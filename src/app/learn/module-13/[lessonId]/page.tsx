import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_13,
  MODULE_13_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_13.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module13LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_13_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_13.index}
        moduleTitle={MODULE_13.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-13/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_13_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_13_ID}
      basePath="/learn/module-13"
      lessons={MODULE_13.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-13"
      finalLabel="Back to Module 13"
    />
  );
}
