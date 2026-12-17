import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_29,
  MODULE_29_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_29.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module29LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_29_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_29.index}
        moduleTitle={MODULE_29.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-29/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_29_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_29_ID}
      basePath="/learn/module-29"
      lessons={MODULE_29.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-29"
      finalLabel="Back to Module 29"
    />
  );
}
