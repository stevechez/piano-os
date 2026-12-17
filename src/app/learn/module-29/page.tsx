import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import { MODULE_29, MODULE_29_ID } from "@/features/curriculum/modules";
import { LessonList } from "@/components/lesson/LessonList";

export default async function Module29Page() {
  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_29.index}
        moduleTitle={MODULE_29.title}
        isAuthenticated={isAuthenticated}
        redirectTo="/learn/module-29"
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-14 sm:px-6 md:py-20">
      <span className="text-xs font-medium tracking-[0.14em] text-gold uppercase">
        Module 29
      </span>
      <h1 className="mt-2 font-serif text-3xl leading-[1.15] font-medium tracking-tight md:text-4xl">
        {MODULE_29.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{MODULE_29.subtitle}</p>

      <div className="mt-10">
        <LessonList
          lessons={MODULE_29.lessons}
          moduleId={MODULE_29_ID}
          basePath="/learn/module-29"
          completionCopy={{
            heading: "You've completed Module 29.",
            body: "A fourth original song — rolled in six, sharpened home. Two modules of technique, one piece of music.",
          }}
        />
      </div>
    </div>
  );
}
