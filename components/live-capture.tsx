"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AudioLines, Languages, Volume2 } from "lucide-react";
import { maxTurns, type Interview } from "@/lib/live";
import { submit, errorText } from "@/lib/client";
import { useGeminiVoice } from "./gemini-voice";
import { Transcript } from "./document";
import Recorder from "./recorder";

export default function LiveCapture({ initial }: { initial: Interview }) {
  const [state, setState] = useState(initial);
  const [recording, setRecording] = useState(false);
  const [working, setWorking] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState<{ url: string; id: string } | null>(
    null,
  );
  const lock = useRef(false);
  const finishId = useRef("");
  const voice = useGeminiVoice(state.record.language);
  const router = useRouter();
  const limit = state.record.turns.length >= maxTurns;
  async function run(
    action: "turn" | "generate",
    clip?: { url: string; id: string },
  ) {
    if (lock.current) return;
    lock.current = true;
    voice.stop();
    setError("");
    setWorking(
      action === "turn"
        ? "Transcribing your response and preparing a follow-up…"
        : "Organizing your interview into a knowledge document…",
    );
    try {
      if (!finishId.current) finishId.current = crypto.randomUUID();
      const next: Interview = await (
        await submit(
          action,
          {
            id: state.record.id,
            revision: String(state.revision),
            requestId: clip?.id ?? finishId.current,
          },
          clip?.url,
        )
      ).json();
      setState(next);
      setPending(null);
      finishId.current = "";
      if (next.stage === "review") {
        router.push("/review?id=" + next.record.id);
        return;
      }
      if (next.record.turns.length < maxTurns) void voice.speak(next.question);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setWorking("");
      lock.current = false;
    }
  }
  return (
    <div className="inner-wrap capture-wrap">
      <div className="eyebrow ruled">Voice interview</div>
      <h1>Your interview</h1>
      <p className="lead">
        Share one response at a time. You can finish whenever you have captured
        what matters.
      </p>
      <div className="panel interview-panel">
        <div className="section-row slim">
          <span className="pill">
            <AudioLines size={15} />
            Gemini interviewer
          </span>
          <span className="meta">
            <Languages size={15} />
            {state.record.language}
          </span>
        </div>
        <div className="interview-body">
          <div className="eyebrow">
            {limit
              ? "Ready for review"
              : "Question " + (state.record.turns.length + 1)}
          </div>
          <h2>
            {limit ? "Your interview is ready to review." : state.question}
          </h2>
          {!limit && (
            <button
              className="text-btn"
              disabled={!!working || recording}
              onClick={() =>
                voice.active ? voice.stop() : voice.speak(state.question)
              }
            >
              <Volume2 size={16} />
              {voice.active
                ? "Stop playback"
                : "Listen again / repeat question"}
            </button>
          )}
          {voice.status && (
            <p className="note" role="status">
              {voice.status}
            </p>
          )}
          {!working && !pending && !limit && (
            <Recorder
              consent
              onBusy={(b) => {
                setRecording(b);
                if (b) voice.stop();
              }}
              onAccept={(url) => {
                const clip = { url, id: crypto.randomUUID() };
                setPending(clip);
                void run("turn", clip);
              }}
            />
          )}
          {working && (
            <p className="notice" role="status">
              {working}
            </p>
          )}
          {error && (
            <p className="notice warning" role="alert">
              {error}
            </p>
          )}
          {pending && !working && (
            <div className="recorder">
              <audio controls src={pending.url} />
              <div className="actions">
                <button
                  className="btn secondary"
                  onClick={() => {
                    setPending(null);
                    setError("");
                  }}
                >
                  Record again
                </button>
                <button
                  className="btn primary"
                  onClick={() => run("turn", pending)}
                >
                  Retry this response
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="section-row interview-bottom">
          <span className="note">
            {state.record.turns.length} accepted responses
          </span>
          <button
            className="text-btn"
            disabled={
              !!working || recording || !!pending || !state.record.turns.length
            }
            onClick={() => run("generate")}
          >
            Finish interview
          </button>
        </div>
      </div>
      <Transcript turns={state.record.turns} sample={false} open />
    </div>
  );
}
