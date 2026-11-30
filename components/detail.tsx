"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Check,
  ChevronLeft,
  Languages,
  MessageCircle,
  Mic,
  RotateCcw,
  Square,
  Trash2,
  UserRound,
  Volume2,
} from "lucide-react";
import {
  formatDate,
  languages,
  samples,
  type Knowledge,
  type Language,
} from "@/lib/knowledge";
import { DocumentContent } from "./document";
import { Listen } from "./voice";
import Recorder from "./recorder";
import { useSession, type QATurn } from "./session";
import { submit, errorText } from "@/lib/client";
import { useGeminiVoice } from "./gemini-voice";

const nativeLabels: Record<Language, string> = {
  English: "English",
  Hindi: "हिन्दी",
  Telugu: "తెలుగు",
  Tamil: "தமிழ்",
};

function Ask({
  record,
  liveAvailable,
  unavailable,
}: {
  record: Knowledge;
  liveAvailable: boolean;
  unavailable: string;
}) {
  const {
    conversations,
    appendQA,
    clearQA,
    voiceConsented,
    setVoiceConsented,
  } = useSession();
  const messages = conversations[record.id] ?? [];
  const [language, setLanguage] = useState<Language>(
    record.sample ? "English" : record.language,
  );
  const [text, setText] = useState("");
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [recording, setRecording] = useState(false);
  const [clip, setClip] = useState("");
  const [transcribed, setTranscribed] = useState("");
  const [phase, setPhase] = useState<"idle" | "transcribing" | "thinking">(
    "idle",
  );
  const [error, setError] = useState("");
  const lock = useRef(false);
  const recordingRef = useRef(false);
  const voice = useGeminiVoice(language);
  const live = liveAvailable;
  const busy = phase !== "idle";

  useEffect(() => {
    return () => {
      voice.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [record.id]);

  function historyPayload() {
    return JSON.stringify(
      messages.slice(-10).map((m) => ({
        question: m.question,
        answer: m.answer,
      })),
    );
  }

  function recordPayload(): Record<string, string> {
    return record.id.startsWith("local-")
      ? { record: JSON.stringify(record) }
      : {};
  }

  async function submitQuestion(
    input: string,
    options?: { audioUrl?: string; autoSpeak?: boolean },
  ) {
    const q = input.trim();
    if (!q || lock.current) return;
    lock.current = true;
    setPhase("thinking");
    setError("");
    try {
      const reply = (await (
        await submit("ask", {
          id: record.id,
          question: q,
          language,
          history: historyPayload(),
          ...recordPayload(),
        })
      ).json()) as {
        question: string;
        answer: string;
        source?: string;
        quote?: string;
        language?: Language;
      };
      const turn: QATurn = {
        id: crypto.randomUUID(),
        question: reply.question || q,
        answer: reply.answer,
        source: reply.source,
        quote: reply.quote,
        language: reply.language ?? language,
        mode: "live",
        audioUrl: options?.audioUrl,
      };
      appendQA(record.id, turn);
      setText("");
      setTranscribed("");
      setClip("");
      setPhase("idle");
      if (options?.autoSpeak && !recordingRef.current) {
        void voice.speak(turn.answer, turn.id, turn.language);
      }
    } catch (e) {
      setError(errorText(e));
      setPhase("idle");
    } finally {
      lock.current = false;
    }
  }

  async function submitVoiceQuestion(audioUrl: string) {
    if (!audioUrl || lock.current) return;
    lock.current = true;
    voice.stop();
    setPhase("transcribing");
    setTranscribed("");
    setError("");
    let questionText = "";
    try {
      const transcribedResult = (await (
        await submit(
          "transcribe",
          {
            id: record.id,
            language,
            ...recordPayload(),
          },
          audioUrl,
        )
      ).json()) as { question: string };
      questionText = transcribedResult.question.trim();
      setTranscribed(questionText);
      setText(questionText);
    } catch (e) {
      setError(errorText(e));
      setPhase("idle");
      lock.current = false;
      return;
    }

    setPhase("thinking");
    try {
      const reply = (await (
        await submit("ask", {
          id: record.id,
          question: questionText,
          language,
          history: historyPayload(),
          ...recordPayload(),
        })
      ).json()) as {
        question: string;
        answer: string;
        source?: string;
        quote?: string;
        language?: Language;
      };
      const turn: QATurn = {
        id: crypto.randomUUID(),
        question: reply.question || questionText,
        answer: reply.answer,
        source: reply.source,
        quote: reply.quote,
        language: reply.language ?? language,
        mode: "live",
        audioUrl,
      };
      appendQA(record.id, turn);
      setText("");
      setTranscribed("");
      setClip("");
      setPhase("idle");
      if (!recordingRef.current) {
        void voice.speak(turn.answer, turn.id, turn.language);
      }
    } catch (e) {
      setError(errorText(e));
      setPhase("idle");
    } finally {
      lock.current = false;
    }
  }

  async function ask(input: string) {
    const q = input.trim();
    if (!q) return;
    voice.stop();
    if (live) {
      await submitQuestion(q);
      return;
    }
    const normalise = (s: string) =>
      s
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, "")
        .replace(/\s+/g, " ")
        .trim();
    const prepared =
      record.examples ??
      (record.example
        ? [
            {
              question: record.example.question,
              answer: record.example.answer,
              source: record.example.section,
            },
          ]
        : []);
    const match = prepared.find(
      (item) => normalise(item.question) === normalise(q),
    );
    appendQA(record.id, {
      id: crypto.randomUUID(),
      question: q,
      answer: match
        ? match.answer
        : record.sample
          ? "There is no prepared demonstration answer for this question. Try one of the suggested questions above, or inspect the illustrative transcript and missing information section."
          : "AI service not configured. Only local audio recording and transcript inspection are available without a Gemini API key.",
      source: match ? match.source : undefined,
      language: record.language,
      mode: "demo",
    });
    setText("");
  }

  function handleClear() {
    voice.stop();
    clearQA(record.id);
    setText("");
    setTranscribed("");
    setClip("");
    setError("");
  }

  const suggested =
    record.examples ??
    (record.example
      ? [
          {
            question: record.example.question,
            answer: record.example.answer,
            source: record.example.section,
          },
        ]
      : []);

  const liveStatus = recording
    ? "Recording voice question…"
    : phase === "transcribing"
      ? "Transcribing your voice question…"
      : phase === "thinking"
        ? "Thinking · Checking the knowledge record…"
        : voice.phase === "preparing"
          ? "Preparing spoken answer…"
          : voice.phase === "speaking"
            ? "Speaking answer…"
            : "";

  return (
    <section className="panel ask">
      <div className="section-row slim">
        <div className="eyebrow">
          <MessageCircle size={15} />
          Knowledge Q&A
        </div>
        {(messages.length > 0 || clip || error) && (
          <button
            type="button"
            className="text-btn"
            disabled={busy || recording}
            onClick={handleClear}
          >
            <Trash2 size={15} />
            Clear conversation
          </button>
        )}
      </div>
      <h2>Ask about this knowledge</h2>
      <p>
        {live
          ? record.sample
            ? "Ask by typing or voice in your preferred language. Answers use only this illustrative sample record (not an authentic expert interview)."
            : "Ask by typing or voice in your preferred language. Answers are grounded strictly in this preserved interview and knowledge document."
          : record.sample
            ? (unavailable ? unavailable + " " : "") +
              "Try a prepared demonstration question to see an answer grounded in the illustrative sample transcript."
            : (unavailable || "AI service not configured.") +
              " You can record and play back a question locally."}
      </p>
      {live && (
        <div className="qa-languages" role="group" aria-label="Question and answer language">
          <span className="meta">
            <Languages size={15} />
            Q&A language:
          </span>
          <div className="filters">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={language === lang}
                disabled={busy || recording}
                onClick={() => setLanguage(lang)}
              >
                {nativeLabels[lang]}
                {lang !== "English" ? ` (${lang})` : ""}
              </button>
            ))}
          </div>
        </div>
      )}
      {suggested.length > 0 && (
        <div className="actions">
          {suggested.map((item) => (
            <button
              key={item.question}
              type="button"
              className="suggestion"
              disabled={busy || recording}
              onClick={() => {
                setText(item.question);
                void ask(item.question);
              }}
            >
              {item.question}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(text);
        }}
      >
        <label className="sr-only" htmlFor="ask-text">
          Your question
        </label>
        <input
          id="ask-text"
          placeholder={
            live
              ? `Ask a question or follow-up in ${language}…`
              : "Type a question…"
          }
          value={text}
          disabled={busy || recording}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="btn primary small"
          disabled={busy || recording || !text.trim()}
        >
          Ask
        </button>
      </form>
      <button
        type="button"
        className="text-btn"
        disabled={busy}
        onClick={() => {
          const next = !voiceOpen;
          if (next) voice.stop();
          setVoiceOpen(next);
        }}
      >
        <Mic size={17} />
        {voiceOpen ? "Close voice question" : "Record a voice question"}
      </button>
      {voiceOpen && (
        <Recorder
          remote={live}
          consent={live ? voiceConsented : false}
          acceptLabel={live ? "Ask voice question" : "Keep question"}
          onBusy={(b) => {
            recordingRef.current = b;
            setRecording(b);
            if (b) voice.stop();
          }}
          onAccept={(url) => {
            setClip(url);
            setVoiceOpen(false);
            recordingRef.current = false;
            setRecording(false);
            if (live) {
              setVoiceConsented(true);
              void submitVoiceQuestion(url);
            }
          }}
        />
      )}
      {liveStatus && (
        <p className="notice qa-status" role="status">
          {liveStatus}
        </p>
      )}
      {transcribed && busy && (
        <div className="qa-transcribed" role="status">
          <span className="eyebrow">Transcribed question</span>
          <p>{transcribed}</p>
        </div>
      )}
      {clip && !busy && (
        <div className="audio-row">
          <p>
            {live
              ? "Your voice question"
              : "Your voice question · AI service not configured for transcription."}
          </p>
          <audio controls src={clip} />
          {live && error && (
            <div className="actions">
              {transcribed ? (
                <button
                  type="button"
                  className="text-btn"
                  disabled={busy || recording}
                  onClick={() =>
                    void submitQuestion(transcribed, {
                      audioUrl: clip,
                      autoSpeak: true,
                    })
                  }
                >
                  <RotateCcw size={15} />
                  Retry answer
                </button>
              ) : (
                <button
                  type="button"
                  className="text-btn"
                  disabled={busy || recording}
                  onClick={() => void submitVoiceQuestion(clip)}
                >
                  <RotateCcw size={15} />
                  Retry voice question
                </button>
              )}
            </div>
          )}
        </div>
      )}
      {error && (
        <div className="notice warning" role="alert">
          <span>{error}</span>
          {live && !clip && text.trim() && (
            <button
              type="button"
              className="text-btn"
              disabled={busy || recording}
              onClick={() => void submitQuestion(text)}
            >
              <RotateCcw size={15} />
              Retry
            </button>
          )}
        </div>
      )}
      {messages.length > 0 && (
        <div className="qa-thread" aria-live="polite">
          {messages.map((msg) => {
            const isActiveTurn = voice.activeKey === msg.id;
            const isSpeakingTurn = isActiveTurn && voice.active;
            return (
              <div className="answer" key={msg.id}>
                <div className="section-row slim">
                  <span className="eyebrow">
                    {msg.mode === "demo"
                      ? record.sample
                        ? "Demonstration answer"
                        : "Local preview"
                      : record.sample
                        ? "Illustrative sample · Gemini Q&A"
                        : "From the interview · Gemini Q&A"}
                  </span>
                  <span className="meta">
                    <Languages size={14} />
                    {msg.language}
                  </span>
                </div>
                <h3>{msg.question}</h3>
                {msg.audioUrl && (
                  <audio controls src={msg.audioUrl} aria-label="Your voice question" />
                )}
                <p>{msg.answer}</p>
                {msg.quote && (
                  <blockquote className="qa-quote">“{msg.quote}”</blockquote>
                )}
                <p className="meta">
                  <BookOpen size={16} />
                  {msg.source
                    ? "Source · " + msg.source + " · " + record.title
                    : "Source · Not captured in this record"}
                </p>
                {msg.mode === "live" ? (
                  <div>
                    <button
                      type="button"
                      className="text-btn"
                      disabled={recording}
                      onClick={() =>
                        isSpeakingTurn
                          ? voice.stop()
                          : void voice.speak(msg.answer, msg.id, msg.language)
                      }
                    >
                      {isSpeakingTurn ? (
                        <Square size={15} />
                      ) : (
                        <Volume2 size={16} />
                      )}
                      {isSpeakingTurn ? "Stop playback" : "Listen to answer"}
                    </button>
                    {isActiveTurn && voice.status && (
                      <p className="note" role="status">
                        {voice.status}
                      </p>
                    )}
                  </div>
                ) : (
                  <Listen
                    text={msg.answer}
                    label="Listen to answer"
                    lang={undefined}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
export default function Detail({
  id,
  saved,
  persistent,
  liveAvailable = false,
  unavailable = "",
}: {
  id: string;
  saved: boolean;
  persistent?: Knowledge;
  liveAvailable?: boolean;
  unavailable?: string;
}) {
  const { records } = useSession();
  const local = records.find((r) => r.id === id);
  const record = persistent ?? local ?? samples.find((r) => r.id === id);
  if (!record)
    return (
      <div className="inner-wrap empty">
        <BookOpen size={40} />
        <h1>Record unavailable</h1>
        <p>Recordings saved in a tab expire when it is reloaded or closed.</p>
        <Link className="btn primary" href="/library">
          Open Knowledge Library
        </Link>
      </div>
    );
  return (
    <article className="inner-wrap">
      <Link href="/library" className="text-btn back">
        <ChevronLeft size={17} />
        Knowledge Library
      </Link>
      {saved && (local || persistent) && (
        <p className="notice">
          <Check size={18} />
          {persistent
            ? "Confirmed and saved in the knowledge library."
            : "Confirmed and saved in this tab."}
        </p>
      )}
      <div className="pills">
        <span className="pill">
          {record.sample
            ? "Sample content"
            : persistent
              ? "Expert confirmed"
              : "Local recording"}
        </span>
        <span className="meta">{record.category}</span>
        <span className="meta">
          <Languages size={15} />
          {record.language}
        </span>
      </div>
      <h1>{record.title}</h1>
      <p className="lead">{record.description}</p>
      <p className="byline">
        {record.expert && (
          <>
            <UserRound size={17} />
            {record.expert}
            <br />
          </>
        )}
        {record.context && (
          <>
            {record.context}
            <br />
          </>
        )}
        {record.sample ? "Illustrative sample · " : "Captured "}
        {formatDate(record.date)}
      </p>
      {record.image && (
        <div className="detail-image">
          <Image
            src={record.image}
            fill
            sizes="(max-width: 800px) 100vw, 800px"
            alt={record.title}
          />
        </div>
      )}
      <DocumentContent record={record} />
      <Ask
        record={record}
        liveAvailable={liveAvailable}
        unavailable={unavailable}
      />
    </article>
  );
}
