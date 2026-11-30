"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { samples } from "@/lib/knowledge";
import SamplePlayer, { type HeroSample } from "./sample-player";
import { useNarration } from "./voice";

function sampleLine(id: string) {
  return samples.find((record) => record.id === id)?.turns[0]?.answer ?? "";
}

const slides: ReadonlyArray<{
  src: string;
  alt: string;
  label: string;
  sample: HeroSample;
}> = [
  {
    src: "/images/hero.webp",
    alt: "Two generations preparing mango pickle together in an Indian kitchen",
    label: "Personal knowledge: Grandmother sharing traditional cooking knowledge",
    sample: {
      id: "andhra-mango-pickle",
      title: "Traditional Andhra mango pickle",
      line: sampleLine("andhra-mango-pickle"),
      href: "/capture?mode=sample",
      linkLabel: "Open the sample interview",
    },
  },
  {
    src: "/images/handloom.webp",
    alt: "Experienced Indian artisan working with a wooden shuttle on a traditional handloom",
    label: "Cultural knowledge: Experienced artisan demonstrating traditional handloom weaving",
    sample: {
      id: "traditional-handloom-weaving",
      title: "Traditional handloom weaving",
      line: sampleLine("traditional-handloom-weaving"),
      href: "/library/traditional-handloom-weaving",
      linkLabel: "Open the knowledge record",
    },
  },
  {
    src: "/images/textile.webp",
    alt: "Senior Indian textile mill technician inspecting and adjusting a vintage textile machine",
    label: "Professional knowledge: Senior technician sharing textile machine expertise",
    sample: {
      id: "textile-machine-maintenance",
      title: "Textile machine maintenance",
      line: sampleLine("textile-machine-maintenance"),
      href: "/library/textile-machine-maintenance",
      linkLabel: "Open the knowledge record",
    },
  },
];

const SLIDE_INTERVAL_MS = 3000;

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Automatic crossfading slideshow for the homepage hero image,
 * synchronized with the floating sample conversation card.
 */
export default function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const narration = useNarration();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    if (reducedMotion || narration.speaking) return;
    const timer = window.setTimeout(() => {
      setPrevious(active);
      setActive((active + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [active, reducedMotion, narration.speaking]);

  function selectSlide(index: number) {
    if (index === active) return;
    if (narration.speaking) narration.stop();
    setPrevious(active);
    setActive(index);
  }

  return (
    <>
      <div
        className="hero-slides"
        role="region"
        aria-roledescription="carousel"
        aria-label="Knowledge preservation stories"
      >
        {slides.map((slide, index) => {
          const isActive = index === active;
          const isPrevious = index === previous;
          const stateClass = isActive
            ? "is-active"
            : isPrevious
              ? "is-previous"
              : "";

          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "eager"}
              sizes="(max-width: 800px) 100vw, 49vw"
              aria-hidden={!isActive}
              className={`hero-slide ${stateClass}`.trim()}
            />
          );
        })}
        <div
          className="hero-dots"
          role="group"
          aria-label="Choose hero image"
        >
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              className={`hero-dot ${index === active ? "is-active" : ""}`.trim()}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.label}`}
              aria-pressed={index === active}
              onClick={() => selectSlide(index)}
            />
          ))}
        </div>
      </div>
      <SamplePlayer sample={slides[active].sample} narration={narration} />
    </>
  );
}
