"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, Square } from "lucide-react";

export function useNarration() {
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("");
  const phrase = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => {
      if (phrase.current) window.speechSynthesis?.cancel();
    };
  }, []);
  function stop() {
    window.speechSynthesis?.cancel();
    phrase.current = null;
    setSpeaking(false);
  }
  function speak(text: string, language = "en-IN") {
    setNotice("");
    const engine = window.speechSynthesis;
    const voice = engine
      ?.getVoices()
      .find(
        (v) =>
          v.localService && v.lang.split(/[-_]/)[0] === language.split("-")[0],
      );
    if (!engine || !voice) {
      setNotice(
        "A local voice for this language is unavailable. You can read the text on screen.",
      );
      return;
    }
    stop();
    const speech = new SpeechSynthesisUtterance(text);
    phrase.current = speech;
    speech.voice = voice;
    speech.lang = voice.lang;
    speech.onstart = () => {
      if (phrase.current === speech) setSpeaking(true);
    };
    speech.onend = () => {
      if (phrase.current === speech) {
        setSpeaking(false);
        phrase.current = null;
      }
    };
    speech.onerror = (event) => {
      if (phrase.current !== speech) return;
      setSpeaking(false);
      if (event.error !== "interrupted" && event.error !== "canceled")
        setNotice("Audio could not play. You can read the text on screen.");
    };
    engine.speak(speech);
  }
  return { speak, stop, speaking, notice };
}
export function Listen({
  text,
  label = "Listen again",
  lang,
}: {
  text: string;
  label?: string;
  lang?: string;
}) {
  const voice = useNarration();
  return (
    <div>
      <button
        className="text-btn"
        onClick={() =>
          voice.speaking ? voice.stop() : voice.speak(text, lang)
        }
      >
        {voice.speaking ? <Square size={16} /> : <Volume2 size={17} />}{" "}
        {voice.speaking ? "Stop playback" : label}
      </button>
      {voice.notice && (
        <p className="note" role="status">
          {voice.notice}
        </p>
      )}
    </div>
  );
}
export function Wave({ className = "" }: { className?: string }) {
  const heights = [
    6, 10, 17, 9, 22, 31, 17, 25, 11, 19, 30, 38, 23, 15, 27, 18, 9, 22, 29, 14,
    19, 10, 15, 8, 5,
  ];
  return (
    <span aria-hidden="true" className={"wave " + className}>
      {heights.map((h, i) => (
        <i key={i} style={{ height: h + "%" }} />
      ))}
    </span>
  );
}
