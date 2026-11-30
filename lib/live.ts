import type { Knowledge } from "./knowledge";

export type Interview = {
  record: Knowledge;
  question: string;
  stage: "capture" | "review" | "saved";
  revision: number;
  lastRequest: string;
};
export const maxAudioBytes = 8 * 1024 * 1024;
export const maxTurns = 12;
