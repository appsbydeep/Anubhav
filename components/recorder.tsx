"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Mic, Pause, Play, RotateCcw, Square } from "lucide-react";
import { useSession } from "./session";
type State =
  "ready" | "requesting" | "recording" | "paused" | "processing" | "confirm";
const clock = (seconds: number) =>
  [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
export default function Recorder({
  onAccept,
  onBusy,
  acceptLabel = "Keep recording",
  consent = false,
  remote = false,
}: {
  onAccept: (url: string) => void;
  onBusy?: (busy: boolean) => void;
  acceptLabel?: string;
  consent?: boolean;
  remote?: boolean;
}) {
  const { keepAudio } = useSession();
  const [allowed, setAllowed] = useState(consent);
  const [state, setState] = useState<State>("ready");
  const [error, setError] = useState("");
  const [duration, setDuration] = useState(0);
  const [levels, setLevels] = useState<number[]>([]);
  const [preview, setPreview] = useState("");
  const media = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const context = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const alive = useRef(true);
  const total = useRef(0);
  const started = useRef(0);
  const captured = useRef<Blob | null>(null);
  const locked = useRef(false);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (media.current && media.current.state !== "inactive")
        media.current.stop();
      release();
    };
  }, []);
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  useEffect(() => {
    if (state !== "recording") return;
    const timer = window.setInterval(() => {
      setDuration(
        Math.floor(
          (total.current + performance.now() - started.current) / 1000,
        ),
      );
      if (analyser.current) {
        const values = new Uint8Array(analyser.current.frequencyBinCount);
        analyser.current.getByteFrequencyData(values);
        setLevels(Array.from({ length: 25 }, (_, i) => values[i * 2] / 255));
      }
    }, 100);
    return () => clearInterval(timer);
  }, [state]);
  function release() {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    if (context.current && context.current.state !== "closed")
      void context.current.close().catch(() => {});
    context.current = null;
    analyser.current = null;
  }
  function reset() {
    locked.current = false;
    setState("ready");
    setDuration(0);
    setPreview("");
    setLevels([]);
    captured.current = null;
    onBusy?.(false);
  }
  async function start() {
    if (!allowed || locked.current) return;
    locked.current = true;
    setError("");
    setState("requesting");
    onBusy?.(true);
    try {
      if (
        !navigator.mediaDevices?.getUserMedia ||
        typeof MediaRecorder === "undefined"
      )
        throw new Error(
          "Microphone recording is unavailable in this browser. Use a supported browser on localhost or HTTPS.",
        );
      const input = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) {
        input.getTracks().forEach((t) => t.stop());
        return;
      }
      stream.current = input;
      const recorder = new MediaRecorder(input);
      media.current = recorder;
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        release();
        if (!alive.current) return;
        const blob = new Blob(chunks, {
          type: recorder.mimeType || "audio/webm",
        });
        if (!blob.size) {
          setError("No audio was captured. Please try again.");
          reset();
          return;
        }
        captured.current = blob;
        setPreview(URL.createObjectURL(blob));
        setState("confirm");
      };
      recorder.onerror = () => {
        recorder.onstop = null;
        release();
        if (alive.current) {
          setError(
            "Recording was interrupted. Check your microphone and try again.",
          );
          reset();
        }
      };
      try {
        const ctx = new AudioContext();
        context.current = ctx;
        const meter = ctx.createAnalyser();
        meter.fftSize = 256;
        ctx.createMediaStreamSource(input).connect(meter);
        analyser.current = meter;
      } catch {
        /* Recording also works without an audio level meter. */
      }
      total.current = 0;
      started.current = performance.now();
      recorder.start(250);
      setState("recording");
    } catch (err) {
      release();
      if (!alive.current) return;
      const name = err instanceof Error ? err.name : "";
      setError(
        name === "NotAllowedError"
          ? "Microphone permission denied. Allow microphone access in your browser settings and try again."
          : name === "NotFoundError"
            ? "No microphone was found. Connect a microphone and try again."
            : err instanceof Error
              ? err.message
              : "Microphone access failed. Please try again.",
      );
      reset();
    }
  }
  function pause() {
    if (media.current?.state === "recording") {
      media.current.pause();
      total.current += performance.now() - started.current;
      setState("paused");
    } else if (media.current?.state === "paused") {
      started.current = performance.now();
      media.current.resume();
      setState("recording");
    }
  }
  function stop() {
    if (!media.current || media.current.state === "inactive") return;
    if (media.current.state === "recording")
      total.current += performance.now() - started.current;
    setDuration(Math.floor(total.current / 1000));
    setState("processing");
    media.current.stop();
  }
  const labels = {
    ready: "Ready to record",
    requesting: "Waiting for microphone permission",
    recording: "Recording",
    paused: "Recording paused",
    processing: "Preparing local audio",
    confirm: "Awaiting confirmation",
  };
  return (
    <div className="recorder">
      {!consent && (
        <label className="consent">
          <input
            type="checkbox"
            checked={allowed}
            disabled={state !== "ready"}
            onChange={(e) => setAllowed(e.target.checked)}
          />
          {remote
            ? "I agree to send this recording to Google Gemini for processing. Accepted interview corrections are saved with the original audio."
            : "I agree to record my voice in this tab. Audio is cleared when I reload or close the tab."}
        </label>
      )}
      <div className="record-status" role="status">
        {labels[state]}
      </div>
      {(state === "ready" || state === "requesting") && (
        <button
          className="mic-button"
          disabled={!allowed || state === "requesting"}
          onClick={start}
          aria-label="Start recording"
        >
          <Mic size={34} />
        </button>
      )}
      {(state === "recording" || state === "paused") && (
        <>
          <button
            className="mic-button recording"
            onClick={stop}
            aria-label="Stop recording"
          >
            <Square size={27} fill="currentColor" />
          </button>
          <div className="meter" aria-hidden="true">
            {levels.map((n, i) => (
              <i
                key={i}
                style={{ height: (state === "paused" ? 3 : 3 + n * 30) + "px" }}
              />
            ))}
          </div>
        </>
      )}
      {state !== "confirm" && <span className="timer">{clock(duration)}</span>}
      {state === "ready" && (
        <p className="note">Tap the microphone to start.</p>
      )}
      {(state === "recording" || state === "paused") && (
        <button className="btn secondary small" onClick={pause}>
          {state === "paused" ? <Play size={16} /> : <Pause size={16} />}{" "}
          {state === "paused" ? "Resume" : "Pause"}
        </button>
      )}
      {state === "confirm" && (
        <>
          <audio controls src={preview} aria-label="Play back your recording" />
          <div className="actions">
            <button className="btn secondary small" onClick={reset}>
              <RotateCcw size={16} />
              Record again
            </button>
            <button
              className="btn primary small"
              onClick={() => {
                if (captured.current) {
                  const url = keepAudio(captured.current);
                  reset();
                  onAccept(url);
                }
              }}
            >
              <Check size={16} />
              {acceptLabel}
            </button>
          </div>
        </>
      )}
      {error && (
        <p className="notice warning" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
