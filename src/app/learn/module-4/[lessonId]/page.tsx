import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_4,
  MODULE_4_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_4.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module4LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_4_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_4.index}
        moduleTitle={MODULE_4.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-4/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_4_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_4_ID}
      basePath="/learn/module-4"
      lessons={MODULE_4.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-4"
      finalLabel="Back to Module 4"
    />
  );
}
