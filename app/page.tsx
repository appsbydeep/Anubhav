import Link from "next/link";
import {
  Mic,
  MessagesSquare,
  BookOpenCheck,
  LibraryBig,
  BookOpen,
} from "lucide-react";
import Hero from "@/components/hero";
import { KnowledgeCard } from "@/components/card";
import { samples } from "@/lib/knowledge";

const steps = [
  {
    icon: Mic,
    title: "Speak naturally",
    text: "Share a skill, a story or a memory in your own language.",
  },
  {
    icon: MessagesSquare,
    title: "Guided conversation",
    text: "AI asks thoughtful questions to uncover the details.",
  },
  {
    icon: BookOpenCheck,
    title: "Review and preserve",
    text: "Check the details and keep your knowledge in your own words.",
  },
  {
    icon: LibraryBig,
    title: "Pass it on",
    text: "Others can explore your knowledge and learn from your experience.",
  },
];
export default function Home() {
  return (
    <>
      <Hero />
      <section className="process" id="how-it-works">
        <div className="wrap">
          <div className="section-intro">
            <div className="eyebrow ruled">The process</div>
            <h2>How Anubhav works</h2>
          </div>
          <div className="steps">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div className="step" key={title}>
                <span className="step-icon">
                  <Icon size={25} strokeWidth={1.65} />
                </span>
                <h3>
                  <span>0{i + 1}</span>
                  {title}
                </h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="library-preview wrap">
        <div className="section-row">
          <div>
            <div className="eyebrow ruled">Sample collection</div>
            <h2>Knowledge Library</h2>
          </div>
          <Link className="text-btn" href="/library">
            <BookOpen size={17} />
            Explore the library
          </Link>
        </div>
        <div className="card-grid">
          {samples
            .filter((record) =>
              [
                "andhra-mango-pickle",
                "traditional-handloom-weaving",
                "textile-machine-maintenance",
              ].includes(record.id),
            )
            .map((record) => (
              <KnowledgeCard key={record.id} record={record} home />
            ))}
        </div>
      </section>
    </>
  );
}
