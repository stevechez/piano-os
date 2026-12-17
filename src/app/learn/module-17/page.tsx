import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_17, MODULE_17_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module17Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_17.index}
        moduleTitle={MODULE_17.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-17"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 17
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_17.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_17.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_17.lessons}
          moduleId={MODULE_17_ID}
          basePath="/learn/module-17"
          completionCopy={{
            heading: "You've completed Module 17.",
            body: "Slower, faster, counted in, held through a whole phrase — you can keep time now.",
          }}
        />
      </div>
    </div>
  );
}
