"use client";
import { useState } from "react";
import Link from "next/link";
import { Play, Square, X } from "lucide-react";
import { Wave } from "./voice";

export type HeroSample = {
  id: string;
  title: string;
  line: string;
  href: string;
  linkLabel: string;
};

export type NarrationControls = {
  speak: (text: string, language?: string) => void;
  stop: () => void;
  speaking: boolean;
  notice: string;
};

export default function SamplePlayer({
  sample,
  narration,
}: {
  sample: HeroSample;
  narration: NarrationControls;
}) {
  const [open, setOpen] = useState(false);
  const { speak, stop, speaking, notice } = narration;

  function close() {
    stop();
    setOpen(false);
  }

  return (
    <div className="player-wrap">
      {open && (
        <div className="excerpt" id="sample-excerpt">
          <div className="section-row">
            <b>Illustrative sample · English</b>
            <button onClick={close} aria-label="Close sample transcript">
              <X size={17} />
            </button>
          </div>
          <p>“{sample.line}”</p>
          {notice && (
            <p className="note" role="status">
              {notice}
            </p>
          )}
          <Link className="text-btn" href={sample.href}>
            {sample.linkLabel}
          </Link>
        </div>
      )}
      <button
        className="sample-player"
        aria-expanded={open}
        aria-label={
          speaking
            ? `Stop sample narration for ${sample.title}`
            : `Listen to the sample conversation: ${sample.title}`
        }
        onClick={() => {
          if (speaking) stop();
          else {
            setOpen(true);
            speak(sample.line);
          }
        }}
      >
        <span className="play-circle">
          {speaking ? (
            <Square size={15} fill="currentColor" />
          ) : (
            <Play size={17} fill="currentColor" />
          )}
        </span>
        <span className="sample-title">
          <small>Sample conversation</small>
          <b>{sample.title}</b>
        </span>
        <Wave />
      </button>
    </div>
  );
}
