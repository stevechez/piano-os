import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_1, MODULE_1_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module1Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_1.index}
        moduleTitle={MODULE_1.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-1"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 1
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_1.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_1.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_1.lessons}
          moduleId={MODULE_1_ID}
          basePath="/learn/module-1"
          completionCopy={{
            heading: "You've completed Module 1.",
            body: "Keyboard patterns, intervals, the major scale, your first chords — the foundation everything else builds on.",
          }}
        />
      </div>
    </div>
  );
}
