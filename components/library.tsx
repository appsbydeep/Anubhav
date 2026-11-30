"use client";
import { useState } from "react";
import Link from "next/link";
import { BookSearch, Mic, Search, X } from "lucide-react";
import { categories, samples, type Knowledge } from "@/lib/knowledge";
import { KnowledgeCard } from "./card";
import { useSession } from "./session";
export default function Library({ saved }: { saved: Knowledge[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const { records } = useSession();
  const collection = [
    ...saved,
    ...records,
    ...samples.filter((s) => !records.some((r) => r.id === s.id)),
  ];
  const filtered = collection.filter(
    (r) =>
      (category === "All" || r.category === category) &&
      [
        r.title,
        r.description,
        r.category,
        r.language,
        r.expert,
        r.context,
        ...r.sections.map((s) => s.title),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="wrap library-page">
      <div className="eyebrow ruled">Preserved knowledge</div>
      <div className="section-row">
        <div>
          <h1>Knowledge Library</h1>
          <p className="lead">
            Explore skills, traditions and stories in the words of the people
            who carry them.
          </p>
        </div>
        <Link className="btn primary" href="/capture">
          <Mic size={18} />
          Start a conversation
        </Link>
      </div>
      <div className="library-tools">
        <label className="search">
          <Search size={20} />
          <input
            aria-label="Search knowledge"
            placeholder="Search knowledge…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery("")}>
              <X size={17} />
            </button>
          )}
        </label>
        <div className="filters" aria-label="Filter by category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="result-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "record" : "records"} ·
        Includes labeled sample content
      </p>
      {filtered.length ? (
        <div className="card-grid">
          {filtered.map((r) => (
            <div key={r.id} className="library-item">
              <KnowledgeCard record={r} />
              <span className="record-type">
                {r.sample
                  ? "Sample content"
                  : r.id.startsWith("live-")
                    ? "Preserved"
                    : "This tab only"}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty panel">
          <BookSearch size={38} />
          <h2>No matching knowledge</h2>
          <p>Try a different search or explore all categories.</p>
          <button
            className="btn secondary"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
