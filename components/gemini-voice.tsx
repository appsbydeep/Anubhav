"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { submit, errorText } from "@/lib/client";
import { languageCodes, type Language } from "@/lib/knowledge";
import { useNarration } from "./voice";
export type VoicePhase = "idle" | "preparing" | "speaking" | "blocked" | "error";
export function useGeminiVoice(language: Language) {
  const device = useNarration();
  const [status, setStatus] = useState("");
  const [phase, setPhase] = useState<VoicePhase>("idle");
  const [activeKey, setActiveKey] = useState("");
  const [active, setActive] = useState(false);
  const track = useRef<HTMLAudioElement | null>(null);
  const cache = useRef(new Map<string, string>());
  const sequence = useRef(0);
  useEffect(() => {
    const urls = cache.current;
    return () => {
      sequence.current = -1;
      track.current?.pause();
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);
  function stop() {
    sequence.current++;
    if (track.current) {
      track.current.pause();
      track.current.currentTime = 0;
    }
    device.stop();
    setActive(false);
    setActiveKey("");
    setPhase("idle");
    setStatus("");
  }
  async function speak(
    text: string,
    key = "",
    langOverride?: Language,
  ): Promise<boolean> {
    stop();
    const version = sequence.current;
    setActive(true);
    setActiveKey(key);
    setPhase("preparing");
    setStatus("Preparing spoken answer…");
    let url = cache.current.get(text);
    if (!url) {
      try {
        const blob = await (await submit("speech", { text })).blob();
        if (version !== sequence.current) return false;
        url = URL.createObjectURL(blob);
        cache.current.set(text, url);
      } catch (err) {
        if (version !== sequence.current) return false;
        setActive(false);
        setPhase("error");
        setStatus(errorText(err) + " Trying a local device voice.");
        device.speak(text, languageCodes[langOverride ?? language]);
        return false;
      }
    }
    if (version !== sequence.current) return false;
    const player = new Audio(url);
    track.current = player;
    player.onended = () => {
      if (sequence.current === version) {
        setActive(false);
        setActiveKey("");
        setPhase("idle");
        setStatus("");
      }
    };
    player.onerror = () => {
      if (sequence.current === version) {
        setActive(false);
        setActiveKey("");
        setPhase("error");
        setStatus(
          "Speech playback failed. You can read the text or try again.",
        );
      }
    };
    try {
      await player.play();
      if (version === sequence.current) {
        setPhase("speaking");
        setStatus("Speaking");
      }
      return true;
    } catch {
      if (version === sequence.current) {
        setActive(false);
        setPhase("blocked");
        setStatus(
          "Automatic playback was blocked by your browser. Tap Listen to answer to play the spoken response.",
        );
      }
      return false;
    }
  }
  return {
    speak,
    stop,
    active: active || device.speaking,
    phase: device.speaking ? ("speaking" as VoicePhase) : phase,
    activeKey,
    status: [status, device.notice].filter(Boolean).join(" "),
  };
}
export function GeminiListen({
  text,
  language,
}: {
  text: string;
  language: Language;
}) {
  const voice = useGeminiVoice(language);
  return (
    <div>
      <button
        className="text-btn"
        onClick={() => (voice.active ? voice.stop() : voice.speak(text))}
      >
        <Volume2 size={16} />
        {voice.active ? "Stop playback" : "Listen to answer"}
      </button>
      {voice.status && (
        <p className="note" role="status">
          {voice.status}
        </p>
      )}
    </div>
  );
}
