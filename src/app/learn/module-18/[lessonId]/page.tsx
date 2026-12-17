import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_18,
  MODULE_18_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_18.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module18LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_18_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_18.index}
        moduleTitle={MODULE_18.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-18/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_18_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_18_ID}
      basePath="/learn/module-18"
      lessons={MODULE_18.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-18"
      finalLabel="Back to Module 18"
    />
  );
}
