"use client";

import { PlayProgressionInteraction } from "./PlayProgressionInteraction";

export interface LessonInteractionProps {
  onComplete: () => void;
}

export function YouWroteAFourthSongInteraction({ onComplete }: LessonInteractionProps) {
  return <PlayProgressionInteraction progressionId="myFourthSong" onComplete={onComplete} />;
}
