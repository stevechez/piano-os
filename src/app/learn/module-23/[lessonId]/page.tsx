import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_23,
  MODULE_23_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_23.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module23LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_23_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_23.index}
        moduleTitle={MODULE_23.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-23/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_23_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_23_ID}
      basePath="/learn/module-23"
      lessons={MODULE_23.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-23"
      finalLabel="Back to Module 23"
    />
  );
}
