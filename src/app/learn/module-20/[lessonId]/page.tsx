import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_20,
  MODULE_20_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_20.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module20LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_20_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_20.index}
        moduleTitle={MODULE_20.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-20/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_20_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_20_ID}
      basePath="/learn/module-20"
      lessons={MODULE_20.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-20"
      finalLabel="Back to Module 20"
    />
  );
}
