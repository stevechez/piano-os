"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PianoKeyboard } from "@/components/piano/PianoKeyboard";
import { playChord } from "@/lib/audio/piano-synth";
import { getChord, getProgression } from "@/lib/music/chords";
import { cn } from "@/lib/utils";

export interface ChordProgressionInteractionProps {
  progressionId: string;
  /** Copy shown before the progression label (e.g. "C → F → G"). */
  promptLabel?: string;
  onComplete: () => void;
}

/**
 * "Click each chord in a progression, in order" — the chip-based,
 * exploratory way to hear a progression (as opposed to
 * PlayProgressionInteraction, which requires actually playing each chord
 * on the keyboard). Shared by onboarding's chords-create-songs and Module
 * 2's pattern-recognition lessons. See
 * docs/46-curriculum-authoring-guide.md.
 */
export function ChordProgressionInteraction({
  progressionId,
  promptLabel = "Click each chord in order to hear the progression:",
  onComplete,
}: ChordProgressionInteractionProps) {
  const progression = useMemo(() => getProgression(progressionId), [progressionId]);
  const chords = useMemo(
    () => progression.chordIds.map(getChord),
    [progression]
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [ringingNotes, setRingingNotes] = useState<string[]>([]);
  const [nudgedIndex, setNudgedIndex] = useState<number | null>(null);
  const [showOrderHint, setShowOrderHint] = useState(false);

  const nudgeTimerRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const ringTimerRef = useRef<number | null>(null);

  const clearFeedbackTimers = () => {
    if (nudgeTimerRef.current !== null) {
      window.clearTimeout(nudgeTimerRef.current);
      nudgeTimerRef.current = null;
    }
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearFeedbackTimers();
      if (ringTimerRef.current !== null) {
        window.clearTimeout(ringTimerRef.current);
        ringTimerRef.current = null;
      }
    };
  }, []);

  const triggerOutOfOrderFeedback = (index: number) => {
    clearFeedbackTimers();
    setNudgedIndex(index);
    setShowOrderHint(true);
    nudgeTimerRef.current = window.setTimeout(() => {
      setNudgedIndex(null);
    }, 280);
    hintTimerRef.current = window.setTimeout(() => {
      setShowOrderHint(false);
    }, 2200);
  };

  const handleChipClick = (index: number) => {
    if (currentStep >= chords.length) return;
    if (index !== currentStep) {
      triggerOutOfOrderFeedback(index);
      return;
    }

    clearFeedbackTimers();
    setNudgedIndex(null);
    setShowOrderHint(false);

    const chord = chords[index];
    playChord(chord.notes);
    setRingingNotes(chord.notes);
    if (ringTimerRef.current !== null) {
      window.clearTimeout(ringTimerRef.current);
    }
    ringTimerRef.current = window.setTimeout(() => {
      setRingingNotes([]);
      ringTimerRef.current = null;
    }, 900);

    const next = index + 1;
    setCurrentStep(next);
    if (next === chords.length) {
      onComplete();
    }
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground">
        {promptLabel}{" "}
        <span className="text-foreground">{progression.label}</span>
      </p>

      <div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {chords.map((chord, i) => {
            const state =
              i < currentStep
                ? "done"
                : i === currentStep
                  ? "current"
                  : "upcoming";
            const isNudged = nudgedIndex === i;

            return (
              <button
                key={chord.id}
                type="button"
                aria-disabled={state !== "current"}
                onClick={() => handleChipClick(i)}
                className={cn(
                  "rounded-2xl border px-4 py-4 text-left transition-all duration-150",
                  state === "done" &&
                    "border-gold/40 bg-gold/10 text-muted-foreground",
                  state === "current" &&
                    "border-gold bg-gold/15 text-foreground hover:scale-[1.02]",
                  state === "upcoming" &&
                    "cursor-not-allowed border-border/60 text-muted-foreground/50",
                  isNudged &&
                    "translate-x-1 border-foreground/35 bg-secondary/70 text-foreground/80"
                )}
              >
                <div className="text-xs uppercase tracking-wide opacity-70">
                  {i + 1}
                </div>
                <div className="mt-1 font-serif text-lg">{chord.name}</div>
              </button>
            );
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className={cn(
            "mt-2.5 min-h-4 text-xs text-muted-foreground transition-opacity duration-200",
            showOrderHint ? "opacity-100" : "opacity-0"
          )}
        >
          {showOrderHint ? "Try the highlighted chord first." : ""}
        </p>
      </div>

      <PianoKeyboard
        startOctave={3}
        endOctave={5}
        highlightedNotes={
          currentStep < chords.length ? chords[currentStep].notes : []
        }
        activeNotes={ringingNotes}
        size="lg"
      />
    </div>
  );
}
