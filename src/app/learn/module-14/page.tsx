import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_14, MODULE_14_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module14Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_14.index}
        moduleTitle={MODULE_14.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-14"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 14
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_14.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_14.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_14.lessons}
          moduleId={MODULE_14_ID}
          basePath="/learn/module-14"
          completionCopy={{
            heading: "You've completed Module 14.",
            body: "Your minor verse, your minor chorus — you've written two songs now, in two different moods.",
          }}
        />
      </div>
    </div>
  );
}
