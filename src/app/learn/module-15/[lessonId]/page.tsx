import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_15,
  MODULE_15_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_15.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module15LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_15_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_15.index}
        moduleTitle={MODULE_15.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-15/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_15_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_15_ID}
      basePath="/learn/module-15"
      lessons={MODULE_15.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-15"
      finalLabel="Back to Module 15"
    />
  );
}
