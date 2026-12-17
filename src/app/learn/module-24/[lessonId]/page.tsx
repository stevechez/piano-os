import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_24,
  MODULE_24_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_24.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module24LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_24_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_24.index}
        moduleTitle={MODULE_24.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-24/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_24_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_24_ID}
      basePath="/learn/module-24"
      lessons={MODULE_24.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-24"
      finalLabel="Back to Module 24"
    />
  );
}
