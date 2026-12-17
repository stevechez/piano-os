import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_3, MODULE_3_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module3Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_3.index}
        moduleTitle={MODULE_3.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-3"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 3
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_3.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_3.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_3.lessons}
          moduleId={MODULE_3_ID}
          basePath="/learn/module-3"
          completionCopy={{
            heading: "You've completed Module 3.",
            body: "You're expressing yourself through music now, not just executing it.",
          }}
        />
      </div>
    </div>
  );
}
