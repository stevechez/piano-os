"use client";

import { PlayProgressionInteraction } from "./PlayProgressionInteraction";

export interface LessonInteractionProps {
  onComplete: () => void;
}

export function YourFourthVerseInteraction({ onComplete }: LessonInteractionProps) {
  return <PlayProgressionInteraction progressionId="myFourthVerse" onComplete={onComplete} />;
}
