import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_12,
  MODULE_12_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_12.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module12LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_12_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_12.index}
        moduleTitle={MODULE_12.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-12/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_12_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_12_ID}
      basePath="/learn/module-12"
      lessons={MODULE_12.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-12"
      finalLabel="Back to Module 12"
    />
  );
}
