# PianoOS — Project Status

**Updated:** 2026-12-17

## Completed This Session
- **Landing Page Polish:** Refined above-the-fold adult-beginner positioning badge in `src/components/marketing/Hero.tsx` and brightened dark-mode muted text/icon contrast in `Hero.tsx` ("See music differently" card) and `src/components/marketing/ProblemSection.tsx` ("Traditional approach" column). Updated `src/components/marketing/PricingSection.tsx` copy from `"Module 1"` to `"the first five lessons free"`.
- **Lesson 4 Chord-Chip Feedback:** Updated `src/components/lesson/interactions/ChordProgressionInteraction.tsx` so out-of-order chip clicks trigger a subtle horizontal nudge + soft border flash and `"Try the highlighted chord first."` inline hint instead of silent failure.
- **Optional Teacher Video Preview:** Added optional `teacherVideoId?: string` to `LessonStepConfig` and `Lesson` (`src/features/curriculum/types.ts`), created the click-to-play `youtube-nocookie.com` facade in `src/components/lesson/TeacherVideoPreview.tsx`, integrated it in `src/components/lesson/LessonStep.tsx`, and attached a placeholder ID (`aqz-KE-bpKQ`) on Onboarding Lesson 1 (`src/features/curriculum/onboarding.ts`).
- **Mid-Lesson Step Resume:** Persisted active step index per lesson in `localStorage` (`pianoos:lesson-step:<lessonId>`) via `src/features/curriculum/progress.ts` and `src/components/lesson/LessonPlayer.tsx`, restoring safely on reload (clamped `0..steps.length - 1`), pinning the final step on completion, and clearing saved step state once completed.
- **Resilience & Deferred Checkout Fallback:** Added `try/catch` fallbacks around server-side Supabase calls (`src/lib/supabase/middleware.ts`, `src/app/learn/layout.tsx`, `src/app/learn/page.tsx`, `src/features/curriculum/actions.ts`) and `writeProgress` (`src/features/curriculum/progress.ts`). Kept Stripe checkout safely deferred in `src/lib/stripe/actions.ts` (`ENABLE_STRIPE_CHECKOUT === "true"`) with an inline notice in `src/components/commerce/UnlockPanel.tsx`. Added `key={step.id}` on `<Interaction>` in `LessonPlayer.tsx` and unmount timer cleanup in `ChordProgressionInteraction.tsx` and `PlayProgressionInteraction.tsx`.
- **Docs & Lint Cleanup:** Synced `docs/39-lesson-engine.md` with `docs/44-learning-curriculum-architecture.md` (onboarding vs. `module-1+`, `teacherVideoId` docs) and resolved all ESLint errors and warnings (`pnpm lint` and `pnpm exec tsc --noEmit` both pass with `0` errors / `0` warnings).

## Stripe Setup Status
- **Active provider:** Stripe only (`stripe` SDK in `package.json`; no Lemon Squeezy integration). Currently configured for Sandbox / Test mode and gated behind `ENABLE_STRIPE_CHECKOUT="true"`.
- **Expected `.env.local` variables:**
  - `STRIPE_SECRET_KEY`
  - `STRIPE_PRICE_MONTHLY`
  - `STRIPE_PRICE_ANNUAL`
  - `STRIPE_WEBHOOK_SECRET`
  - `ENABLE_STRIPE_CHECKOUT` (`"true"` when testing/enabling live checkout)
  - `NEXT_PUBLIC_APP_URL` (for checkout/portal return URLs)

## Remaining Next Steps
1. Paste the two Stripe test-mode Price IDs (`STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_ANNUAL`) into `.env.local`.
2. Obtain `STRIPE_WEBHOOK_SECRET` via the Stripe CLI (`stripe listen --forward-to localhost:3000/api/webhooks/stripe`) and set `ENABLE_STRIPE_CHECKOUT="true"` when ready to test.
3. Run an end-to-end `4242...` test checkout flow (`/learn/complete` → `/checkout/confirm` → `/auth/confirm` → `/learn?welcome=1`).
4. Run `pnpm build` (note: also plan Wave 2 items — subscription-status gating across Modules 1–29 and migrating `src/middleware.ts` to Next.js 16's `src/proxy.ts` convention).
