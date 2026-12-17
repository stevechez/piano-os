"use client";

import { PlayProgressionInteraction } from "./PlayProgressionInteraction";

export interface LessonInteractionProps {
  onComplete: () => void;
}

export function YourFourthChorusInteraction({ onComplete }: LessonInteractionProps) {
  return <PlayProgressionInteraction progressionId="myChorusSharpened" onComplete={onComplete} />;
}
