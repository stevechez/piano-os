import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_5, MODULE_5_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module5Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_5.index}
        moduleTitle={MODULE_5.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-5"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 5
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_5.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_5.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_5.lessons}
          moduleId={MODULE_5_ID}
          basePath="/learn/module-5"
          completionCopy={{
            heading: "You've completed Module 5.",
            body: "Broken chords, alternating bass, and the oom-pah pattern — you're not just playing chords anymore, you're accompanying.",
          }}
        />
      </div>
    </div>
  );
}
