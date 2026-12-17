import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_22, MODULE_22_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module22Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_22.index}
        moduleTitle={MODULE_22.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-22"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 22
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_22.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_22.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_22.lessons}
          moduleId={MODULE_22_ID}
          basePath="/learn/module-22"
          completionCopy={{
            heading: "You've completed Module 22.",
            body: "C/Am, G/Em, D/Bm — every major key's minor twin. You know the whole circle now.",
          }}
        />
      </div>
    </div>
  );
}
