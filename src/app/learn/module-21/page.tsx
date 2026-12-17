import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_21, MODULE_21_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module21Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_21.index}
        moduleTitle={MODULE_21.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-21"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 21
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_21.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_21.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_21.lessons}
          moduleId={MODULE_21_ID}
          basePath="/learn/module-21"
          completionCopy={{
            heading: "You've completed Module 21.",
            body: "One step, two steps, further away, and back home — you can see the map now.",
          }}
        />
      </div>
    </div>
  );
}
