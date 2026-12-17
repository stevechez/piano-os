import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_10, MODULE_10_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module10Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_10.index}
        moduleTitle={MODULE_10.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-10"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 10
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_10.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_10.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_10.lessons}
          moduleId={MODULE_10_ID}
          basePath="/learn/module-10"
          completionCopy={{
            heading: "You've completed Module 10.",
            body: "Your verse, your bridge, your chorus — ten modules of understanding, one complete performance.",
          }}
        />
      </div>
    </div>
  );
}
