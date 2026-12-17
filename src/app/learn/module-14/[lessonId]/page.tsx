import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_14,
  MODULE_14_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_14.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module14LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_14_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_14.index}
        moduleTitle={MODULE_14.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-14/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_14_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_14_ID}
      basePath="/learn/module-14"
      lessons={MODULE_14.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-14"
      finalLabel="Back to Module 14"
    />
  );
}
