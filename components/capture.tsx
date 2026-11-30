"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AudioLines,
  Check,
  ClipboardList,
  Languages,
  LockKeyhole,
  Mic,
  Play,
  RotateCcw,
  Volume2,
} from "lucide-react";
import {
  languages,
  languageCodes,
  prompts,
  samples,
  type Language,
  type Turn,
} from "@/lib/knowledge";
import { useSession } from "./session";
import { useNarration } from "./voice";
import Recorder from "./recorder";
import { submit, errorText } from "@/lib/client";
import { Transcript } from "./document";

export default function Capture({
  sampleStart,
  unavailable,
}: {
  sampleStart: boolean;
  unavailable: string;
}) {
  const [mode, setMode] = useState<"setup" | "sample" | "local">(
    sampleStart ? "sample" : "setup",
  );
  const [language, setLanguage] = useState<Language>("English");
  const [consent, setConsent] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const { setDraft } = useSession();
  const router = useRouter();
  const voice = useNarration();
  const demo = mode === "sample";
  const sample = samples[0];
  const questions = prompts[demo ? "English" : language];
  const done = step >= questions.length;
  const question = questions[step] ?? "";
  const [startError, setStartError] = useState("");
  const starting = useRef(false);
  const startId = useRef("");
  async function start() {
    if (!consent || starting.current) return;
    if (unavailable) {
      setMode("local");
      return;
    }
    setStartError("");
    setBusy(true);
    starting.current = true;
    if (!startId.current) startId.current = "live-" + crypto.randomUUID();
    try {
      await submit("start", { id: startId.current, language, consent: "yes" });
      router.push("/capture?id=" + startId.current);
    } catch (err) {
      setStartError(errorText(err));
      setBusy(false);
      starting.current = false;
    }
  }
  function finish() {
    voice.stop();
    if (demo) setDraft(sample);
    else
      setDraft({
        id: "local-" + crypto.randomUUID(),
        title: "My knowledge interview",
        description: "A voice interview captured in this tab.",
        category: "Personal",
        language,
        date: new Date().toISOString(),
        sample: false,
        turns,
        sections: [],
        insights: [],
        missing: ["The recording has not been transcribed or structured."],
      });
    router.push("/review");
  }
  return (
    <div className="inner-wrap capture-wrap">
      <div className="eyebrow ruled">Voice interview</div>
      <h1>
        {mode === "setup"
          ? "Start a conversation"
          : demo
            ? "Sample interview"
            : "Your interview"}
      </h1>
      <p className="lead">
        {mode === "setup"
          ? "Bring a skill, a story or a little wisdom. Begin in the language that feels like home."
          : demo
            ? "Explore a scripted conversation about a family’s Andhra mango pickle, shown in English."
            : "Record one answer at a time using the prepared questions below."}
      </p>
      {mode === "setup" ? (
        <>
          <div className="panel setup-panel">
            <div className="panel-heading">
              <span className="step-icon">
                <Languages />
              </span>
              <h2>Choose your language</h2>
            </div>
            <fieldset className="language-options">
              <legend className="sr-only">Preferred language</legend>
              {languages.map((lang, i) => (
                <label
                  key={lang}
                  className={lang === language ? "selected" : ""}
                >
                  <input
                    type="radio"
                    value={lang}
                    name="language"
                    checked={lang === language}
                    onChange={() => setLanguage(lang)}
                  />
                  <b>{["English", "हिन्दी", "తెలుగు", "தமிழ்"][i]}</b>
                  <small>{lang}</small>
                  {lang === language && <Check size={15} />}
                </label>
              ))}
            </fieldset>
            <div className="consent-box">
              <LockKeyhole size={19} />
              <div>
                <b>
                  {unavailable
                    ? "Your recording stays here"
                    : "How your recording is used"}
                </b>
                <p>
                  {unavailable
                    ? unavailable +
                      " Local recordings stay in this tab until you reload or close it."
                    : "Accepted recordings and transcripts are saved on this device’s server. Audio and interview text are sent to Google Gemini. Google may use free-tier content to improve its products. Share only what you are comfortable preserving."}
                </p>
              </div>
            </div>
            <label className="consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              {unavailable
                ? "I agree to record my voice for this interview."
                : "I agree to record, store and send my interview to Gemini."}
            </label>
            <button
              className="btn primary"
              disabled={!consent || busy}
              onClick={start}
            >
              <Mic size={17} />
              {busy ? "Opening interview…" : "Start knowledge capture"}
            </button>
            {startError && (
              <p role="alert" className="notice warning">
                {startError}
              </p>
            )}
          </div>
          <div className="sample-strip">
            <div>
              <h3>Try a sample interview</h3>
              <p>
                Follow a family recipe conversation without using a microphone.
              </p>
            </div>
            <button
              className="btn secondary small"
              onClick={() => setMode("sample")}
            >
              <Play size={15} />
              Open sample
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="panel interview-panel">
            <div className="section-row slim">
              <span className="pill">
                <AudioLines size={15} />
                {demo
                  ? "Sample AI interviewer"
                  : "Prepared interviewer prompts"}
              </span>
              <span className="meta">
                <Languages size={15} />
                {demo ? "English" : language}
              </span>
            </div>
            <div className="interview-body">
              <div className="eyebrow">
                {done
                  ? "Ready for review"
                  : "Question " + (step + 1) + " of " + questions.length}
              </div>
              <h2>{done ? "Your interview is ready to review." : question}</h2>
              {!done && (
                <button
                  disabled={busy}
                  className="text-btn"
                  onClick={() =>
                    voice.speaking
                      ? voice.stop()
                      : voice.speak(
                          question,
                          languageCodes[demo ? "English" : language],
                        )
                  }
                >
                  <Volume2 size={16} />
                  {voice.speaking
                    ? demo
                      ? "AI speaking · Stop sample voice"
                      : "Speaking · Stop playback"
                    : "Listen again / repeat question"}
                </button>
              )}
              {voice.notice && (
                <p className="note" role="status">
                  {voice.notice}
                </p>
              )}
              {demo && !done && (
                <div className="sample-response">
                  {shown ? (
                    <>
                      <span className="eyebrow">Scripted sample response</span>
                      <p>“{sample.turns[step].answer}”</p>
                      <button
                        className="btn primary small"
                        onClick={() => {
                          voice.stop();
                          setTurns([...turns, sample.turns[step]]);
                          setStep(step + 1);
                          setShown(false);
                        }}
                      >
                        {step === 2 ? "Complete sample" : "Next question"}
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn secondary"
                      onClick={() => setShown(true)}
                    >
                      <Play size={16} />
                      Show sample response
                    </button>
                  )}
                </div>
              )}
              {!demo && !done && (
                <Recorder
                  consent={consent}
                  onBusy={(value) => {
                    setBusy(value);
                    if (value) voice.stop();
                  }}
                  onAccept={(audio) => {
                    setTurns([...turns, { question, audio }]);
                    setStep(step + 1);
                  }}
                />
              )}
              {!demo && !done && <p className="note">{unavailable}</p>}
              {done && (
                <button className="btn primary" onClick={finish}>
                  <ClipboardList size={17} />
                  Review {demo ? "sample knowledge" : "interview"}
                </button>
              )}
            </div>
            <div className="section-row interview-bottom">
              <button
                className="text-btn"
                disabled={busy || (!demo && turns.length > 0)}
                onClick={() => {
                  voice.stop();
                  setMode("setup");
                  setStep(0);
                  setTurns([]);
                  setShown(false);
                }}
              >
                <RotateCcw size={15} />
                Back to setup
              </button>
              {!done && (
                <button
                  className="text-btn"
                  disabled={busy || (!demo && !turns.length)}
                  onClick={finish}
                >
                  {demo ? "Finish sample and review" : "Finish interview"}
                </button>
              )}
            </div>
          </div>
          <Transcript turns={turns} sample={demo} open />
          {demo && (
            <details className="panel compact">
              <summary>Preview service messages</summary>
              <div className="details-inner">
                <small className="eyebrow">Interface examples</small>
                <p>
                  <b>Network error.</b> Check your connection and try again.
                </p>
                <p>
                  <b>AI service unavailable.</b> Your audio remains in this tab.
                  Try again later.
                </p>
                <p>
                  <b>AI service not configured.</b> Live transcription and
                  adaptive questions require a configured Gemini free-tier key.
                </p>
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}
