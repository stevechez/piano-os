import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_26, MODULE_26_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module26Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_26.index}
        moduleTitle={MODULE_26.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-26"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 26
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_26.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_26.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_26.lessons}
          moduleId={MODULE_26_ID}
          basePath="/learn/module-26"
          completionCopy={{
            heading: "You've completed Module 26.",
            body: "You can change keys mid-song now — using the circle you already mapped.",
          }}
        />
      </div>
    </div>
  );
}
