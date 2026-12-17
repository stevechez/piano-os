"use client";

import { playChord } from "@/lib/audio/piano-synth";
import { getChord } from "@/lib/music/chords";
import { ChoiceInteraction } from "./ChoiceInteraction";

export interface LessonInteractionProps {
  onComplete: () => void;
}

const C_MAJOR = getChord("cMajor");
const D_MAJOR = getChord("dMajor");
const G7 = getChord("g7");

function playPlainEnding() {
  playChord(C_MAJOR.notes, { duration: 1.6, velocity: 0.5 });
}

function playSharpenedEnding() {
  playChord(D_MAJOR.notes, { duration: 0.6, velocity: 0.35 });
  window.setTimeout(() => playChord(G7.notes, { duration: 0.6, velocity: 0.4 }), 550);
  window.setTimeout(() => playChord(C_MAJOR.notes, { duration: 1.4, velocity: 0.5 }), 1100);
}

const OPTIONS = [
  { id: "plain", label: "Plain Ending", play: playPlainEnding },
  { id: "sharpened", label: "Sharpened Ending", play: playSharpenedEnding },
];

export function AFourthSharpenedEndingInteraction({ onComplete }: LessonInteractionProps) {
  return (
    <ChoiceInteraction
      prompt="Every song needs an ending. Compare landing on C directly to approaching through D and G7 first."
      options={OPTIONS}
      onComplete={onComplete}
    />
  );
}
