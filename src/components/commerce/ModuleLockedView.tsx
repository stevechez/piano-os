import Link from "next/link";
import { Lock } from "lucide-react";
import { UnlockPanel } from "./UnlockPanel";

export interface ModuleLockedViewProps {
  moduleIndex: number;
  moduleTitle: string;
  lessonTitle?: string;
  isAuthenticated: boolean;
  redirectTo: string;
}

/**
 * Shown when a visitor without an active subscription navigates to a paid
 * curriculum module or lesson (`/learn/module-1+`). Reuses UnlockPanel so
 * deferred-checkout behavior and copy stay in one place.
 */
export function ModuleLockedView({
  moduleIndex,
  moduleTitle,
  lessonTitle,
  isAuthenticated,
  redirectTo,
}: ModuleLockedViewProps) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <div className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-gold uppercase">
        <Lock className="h-3.5 w-3.5" strokeWidth={2} />
        <span>Module {moduleIndex} · {moduleTitle}</span>
      </div>

      <h1 className="mt-3 font-serif text-3xl leading-[1.15] font-medium tracking-tight text-balance md:text-4xl">
        {lessonTitle ?? moduleTitle}
      </h1>

      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        This module is part of the full PianoOS curriculum. Start with the five
        free onboarding lessons anytime, or unlock full access below.
      </p>

      <UnlockPanel />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <Link href="/learn" className="transition-colors hover:text-foreground">
          ← Back to the 5 free lessons
        </Link>

        {!isAuthenticated && (
          <Link
            href={`/login?redirectTo=${encodeURIComponent(redirectTo)}`}
            className="text-gold transition-opacity hover:opacity-80"
          >
            Already subscribed? Sign in →
          </Link>
        )}
      </div>
    </div>
  );
}
