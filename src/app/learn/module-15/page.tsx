import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_15, MODULE_15_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module15Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_15.index}
        moduleTitle={MODULE_15.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-15"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 15
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_15.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_15.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_15.lessons}
          moduleId={MODULE_15_ID}
          basePath="/learn/module-15"
          completionCopy={{
            heading: "You've completed Module 15.",
            body: "No staff, no individual notes — just chord names, in order. You can read anything now.",
          }}
        />
      </div>
    </div>
  );
}
