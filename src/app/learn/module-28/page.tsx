import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_28, MODULE_28_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module28Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_28.index}
        moduleTitle={MODULE_28.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-28"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 28
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_28.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_28.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_28.lessons}
          moduleId={MODULE_28_ID}
          basePath="/learn/module-28"
          completionCopy={{
            heading: "You've completed Module 28.",
            body: "V/V — you can borrow a sharper approach to any chord in your key now.",
          }}
        />
      </div>
    </div>
  );
}
