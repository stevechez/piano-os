import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_23, MODULE_23_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module23Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_23.index}
        moduleTitle={MODULE_23.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-23"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 23
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_23.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_23.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_23.lessons}
          moduleId={MODULE_23_ID}
          basePath="/learn/module-23"
          completionCopy={{
            heading: "You've completed Module 23.",
            body: "vii° — the diminished chord. You've built almost every chord that lives inside C major now.",
          }}
        />
      </div>
    </div>
  );
}
