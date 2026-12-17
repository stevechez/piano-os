import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_24, MODULE_24_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module24Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_24.index}
        moduleTitle={MODULE_24.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-24"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 24
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_24.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_24.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_24.lessons}
          moduleId={MODULE_24_ID}
          basePath="/learn/module-24"
          completionCopy={{
            heading: "You've completed Module 24.",
            body: "iii completes the family. Every diatonic chord in C major is one connected story now.",
          }}
        />
      </div>
    </div>
  );
}
