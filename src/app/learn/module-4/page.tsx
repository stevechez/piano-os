import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_4, MODULE_4_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module4Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_4.index}
        moduleTitle={MODULE_4.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-4"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 4
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_4.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_4.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_4.lessons}
          moduleId={MODULE_4_ID}
          basePath="/learn/module-4"
          completionCopy={{
            heading: "You've completed Module 4.",
            body: "Sevenths, suspensions, and where chords come from — all part of your vocabulary now.",
          }}
        />
      </div>
    </div>
  );
}
