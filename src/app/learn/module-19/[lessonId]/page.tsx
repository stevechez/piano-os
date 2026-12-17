import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_19,
  MODULE_19_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_19.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module19LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_19_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_19.index}
        moduleTitle={MODULE_19.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-19/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_19_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_19_ID}
      basePath="/learn/module-19"
      lessons={MODULE_19.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-19"
      finalLabel="Back to Module 19"
    />
  );
}
