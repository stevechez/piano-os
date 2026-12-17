import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_11,
  MODULE_11_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_11.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module11LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_11_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_11.index}
        moduleTitle={MODULE_11.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-11/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_11_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_11_ID}
      basePath="/learn/module-11"
      lessons={MODULE_11.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-11"
      finalLabel="Back to Module 11"
    />
  );
}
