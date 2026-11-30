"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Languages, Mic, FolderOpen } from "lucide-react";
import {
  categories,
  samples,
  type Category,
  type Knowledge,
} from "@/lib/knowledge";
import { useSession } from "./session";
import { DocumentContent } from "./document";
import Recorder from "./recorder";
import type { Interview } from "@/lib/live";
import { submit, errorText } from "@/lib/client";
export default function Review({ initial }: { initial?: Interview }) {
  const session = useSession();
  const [record, setRecord] = useState<Knowledge>(
    initial?.record ?? session.draft ?? samples[0],
  );
  const [correcting, setCorrecting] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  const [revision, setRevision] = useState(initial?.revision ?? 0);
  const [working, setWorking] = useState("");
  const [clip, setClip] = useState<{ url: string; id: string } | null>(null);
  const lock = useRef(false);
  const confirmId = useRef("");
  async function applyCorrection(input: { url: string; id: string }) {
    if (lock.current) return;
    lock.current = true;
    setWorking("Applying your spoken correction…");
    setMessage("");
    try {
      const next: Interview = await (
        await submit(
          "correct",
          { id: record.id, revision: String(revision), requestId: input.id },
          input.url,
        )
      ).json();
      setRevision(next.revision);
      setRecord(next.record);
      setCorrecting(false);
      setClip(null);
      confirmId.current = "";
      setMessage(
        "Correction applied. Review the updated document before confirming.",
      );
    } catch (e) {
      setMessage(errorText(e));
    } finally {
      lock.current = false;
      setWorking("");
    }
  }
  async function save() {
    if (!record.title.trim()) {
      setMessage("Enter a title before saving.");
      return;
    }
    if (initial) {
      if (lock.current) return;
      lock.current = true;
      setWorking("Saving…");
      setMessage("");
      if (!confirmId.current) confirmId.current = crypto.randomUUID();
      try {
        await submit("confirm", {
          id: record.id,
          revision: String(revision),
          requestId: confirmId.current,
          title: record.title,
          description: record.description,
          category: record.category,
        });
        router.push("/library/" + record.id + "?saved=1");
        router.refresh();
      } catch (e) {
        setMessage(errorText(e));
      } finally {
        lock.current = false;
        setWorking("");
      }
      return;
    }
    session.setDraft(record);
    session.save(record);
    router.push("/library/" + record.id + "?saved=1");
  }
  return (
    <div className="inner-wrap">
      <div className="eyebrow ruled">Knowledge review</div>
      <div className="pills">
        <span className="pill">
          {record.sample ? "Sample document" : "Local interview"}
        </span>
        <span className="meta">
          <FolderOpen size={15} />
          {record.category}
        </span>
        <span className="meta">
          <Languages size={16} />
          {record.language}
        </span>
      </div>
      <h1>{record.title || "Untitled interview"}</h1>
      <p className="lead">{record.description}</p>
      {!record.sample && (
        <div className="panel fields">
          <label>
            Knowledge title
            <input
              value={record.title}
              maxLength={160}
              onChange={(e) => setRecord({ ...record, title: e.target.value })}
            />
          </label>
          <label>
            Short description
            <textarea
              value={record.description}
              onChange={(e) =>
                setRecord({ ...record, description: e.target.value })
              }
            />
          </label>
          <label>
            Category
            <select
              value={record.category}
              onChange={(e) =>
                setRecord({ ...record, category: e.target.value as Category })
              }
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      <DocumentContent record={record} />
      <section className="panel review-actions">
        <h2>Ready to preserve?</h2>
        <p>
          Confirm the documented details. Unresolved information stays marked.
          {initial
            ? "Your confirmed record and original recordings will be available in the persistent library."
            : "Your saved copy is available in this tab until you reload or close it."}
        </p>
        <div className="actions">
          <button
            className="btn secondary"
            disabled={!!working}
            onClick={() => {
              setCorrecting(!correcting);
              setClip(null);
            }}
          >
            <Mic size={17} />
            {correcting ? "Close correction" : "Correct by voice"}
          </button>
          <button
            className="btn primary"
            disabled={correcting || !!working}
            onClick={save}
          >
            <Check size={18} />
            Confirm and save
          </button>
        </div>
        {correcting && (
          <>
            <p>
              {initial
                ? "Record the change in your interview language. Gemini will revise the draft using your correction."
                : "Attach a spoken correction to this local copy."}
            </p>
            {!working && !clip && (
              <Recorder
                remote={!!initial}
                acceptLabel="Attach correction"
                onAccept={(audio) => {
                  if (initial) {
                    const input = { url: audio, id: crypto.randomUUID() };
                    setClip(input);
                    void applyCorrection(input);
                    return;
                  }
                  setRecord({
                    ...record,
                    turns: [
                      ...record.turns,
                      { question: "Voice correction", audio },
                    ],
                  });
                  setCorrecting(false);
                  setMessage(
                    "Voice correction attached to the original audio recordings.",
                  );
                }}
              />
            )}
            {clip && !working && (
              <div className="recorder">
                <audio controls src={clip.url} />
                <div className="actions">
                  <button
                    className="btn secondary"
                    onClick={() => setClip(null)}
                  >
                    Record again
                  </button>
                  <button
                    className="btn primary"
                    onClick={() => applyCorrection(clip)}
                  >
                    Retry correction
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        {working && (
          <p className="note" role="status">
            {working}
          </p>
        )}
        {message && (
          <p className="notice" role="status">
            {message}
          </p>
        )}
      </section>
    </div>
  );
}
