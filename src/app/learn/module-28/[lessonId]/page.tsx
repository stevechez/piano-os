import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_28,
  MODULE_28_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_28.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module28LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_28_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_28.index}
        moduleTitle={MODULE_28.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-28/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_28_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_28_ID}
      basePath="/learn/module-28"
      lessons={MODULE_28.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-28"
      finalLabel="Back to Module 28"
    />
  );
}
