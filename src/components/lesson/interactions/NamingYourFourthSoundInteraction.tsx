"use client";

import { playChord, playNote } from "@/lib/audio/piano-synth";
import { getChord, getProgression } from "@/lib/music/chords";
import { ChoiceInteraction } from "./ChoiceInteraction";

export interface LessonInteractionProps {
  onComplete: () => void;
}

const SONG_CHORDS = getProgression("myFourthSong").chordIds.map(getChord);

function playPlain() {
  SONG_CHORDS.forEach((chord, i) => {
    window.setTimeout(() => playChord(chord.notes, { duration: 0.9 }), i * 700);
  });
}

function playRolled() {
  SONG_CHORDS.forEach((chord, i) => {
    const start = i * 900;
    chord.notes.forEach((note, j) => {
      window.setTimeout(() => playNote(note, { duration: 0.3, velocity: 0.28 }), start + j * 150);
    });
    chord.notes.forEach((note, j) => {
      window.setTimeout(() => playNote(note, { duration: 0.3, velocity: 0.22 }), start + 450 + j * 150);
    });
  });
}

const OPTIONS = [
  { id: "plain", label: "Plain Arrangement", play: playPlain },
  { id: "rolled", label: "Rolled in Six", play: playRolled },
];

export function NamingYourFourthSoundInteraction({ onComplete }: LessonInteractionProps) {
  return (
    <ChoiceInteraction
      prompt="Your fourth song, played two ways — plain, and rolled in Module 27's 6/8 texture."
      options={OPTIONS}
      onComplete={onComplete}
    />
  );
}
