import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_9,
  MODULE_9_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_9.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module9LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_9_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_9.index}
        moduleTitle={MODULE_9.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-9/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_9_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_9_ID}
      basePath="/learn/module-9"
      lessons={MODULE_9.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-9"
      finalLabel="Back to Module 9"
    />
  );
}
