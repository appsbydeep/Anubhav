import {
  AudioLines,
  BookOpenText,
  CheckCheck,
  CircleHelp,
  FileText,
  Headphones,
  Lightbulb,
  ListChecks,
  MessageSquareText,
} from "lucide-react";
import { type Knowledge, type Turn } from "@/lib/knowledge";

export function Transcript({
  turns,
  sample,
  language,
  open = false,
}: {
  turns: Turn[];
  sample: boolean;
  language?: string;
  open?: boolean;
}) {
  return (
    <details className="panel compact" open={open}>
      <summary>
        <MessageSquareText size={19} />
        Conversation transcript
      </summary>
      <div className="details-inner">
        {sample && (
          <p className="note">
            Illustrative sample conversation
            {language && language !== "English"
              ? ` · English rendering of ${language} interview`
              : ""}
          </p>
        )}
        {!turns.length ? (
          <p>Your completed turns will appear here.</p>
        ) : (
          turns.map((turn, i) => (
            <div className="transcript-turn" key={i}>
              <small className="eyebrow">Turn {i + 1}</small>
              <b>{turn.question}</b>
              <p>
                {turn.answer ||
                  "This local recording has no transcript."}
              </p>
            </div>
          ))
        )}
      </div>
    </details>
  );
}
export function DocumentContent({ record }: { record: Knowledge }) {
  const icons = [BookOpenText, ListChecks, CheckCheck, Lightbulb, FileText];
  return (
    <div className="document-content">
      <section className="panel">
        <div className="panel-heading">
          <BookOpenText />
          <h2>Structured knowledge</h2>
        </div>
        {record.sections.length ? (
          record.sections.map((section, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div className="doc-section" key={section.title}>
                <h3>
                  <Icon size={18} />
                  {section.title}
                </h3>
                {section.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
                {section.source && (
                  <p className="meta">
                    <MessageSquareText size={14} />
                    Source · {section.source}
                  </p>
                )}
              </div>
            );
          })
        ) : (
          <p>
            No structured sections yet. Your original audio is available below.
          </p>
        )}
      </section>
      <section className="insight-box">
        <div className="panel-heading">
          <Lightbulb />
          <h3>Expert insights</h3>
        </div>
        {record.insights.length ? (
          record.insights.map((item) => <p key={item}>{item}</p>)
        ) : (
          <p>No insights have been extracted.</p>
        )}
      </section>
      <section className="missing-box">
        <div className="panel-heading">
          <CircleHelp />
          <h3>Missing or unconfirmed</h3>
        </div>
        {record.missing.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </section>
      <details className="panel compact">
        <summary>
          <Headphones size={19} />
          Original audio recordings
        </summary>
        <div className="details-inner">
          {record.turns.some((t) => t.audio) ? (
            record.turns.map(
              (t, i) =>
                t.audio && (
                  <div className="audio-row" key={i}>
                    <b>
                      <AudioLines size={16} /> {t.question}
                    </b>
                    <audio controls preload="metadata" src={t.audio} />
                  </div>
                ),
            )
          ) : (
            <p>
              This illustrative sample has no original interview audio. Start a
              microphone interview to hear your own recordings here.
            </p>
          )}
        </div>
      </details>
      <Transcript
        turns={record.turns}
        sample={record.sample}
        language={record.language}
      />
    </div>
  );
}
