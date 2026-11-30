import Link from "next/link";
import { AudioLines, BookOpen, Languages, Mic } from "lucide-react";
import HeroSlideshow from "./hero-slideshow";

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow capsule">
            <AudioLines size={15} />
            Voice-first knowledge preservation
          </div>
          <h1>
            A lifetime of <br />
            experience.
            <br />
            <em>Preserved.</em>
          </h1>
          <p>
            Share what you know in your own language. Anubhav captures your
            knowledge through intelligent voice conversations and preserves it
            for generations to come.
          </p>
          <div className="actions">
            <Link href="/capture" className="btn primary">
              <Mic size={18} />
              Start a conversation
            </Link>
            <Link href="/library" className="btn secondary">
              <BookOpen size={18} />
              Explore knowledge
            </Link>
          </div>
          <div className="hero-languages">
            <Languages size={18} />
            <span>English</span>
            <i />
            हिन्दी
            <i />
            తెలుగు
            <i />
            தமிழ்
          </div>
        </div>
        <figure className="hero-image">
          <HeroSlideshow />
        </figure>
      </div>
    </section>
  );
}
