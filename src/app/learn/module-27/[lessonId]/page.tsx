import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_27,
  MODULE_27_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_27.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module27LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_27_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_27.index}
        moduleTitle={MODULE_27.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-27/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_27_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_27_ID}
      basePath="/learn/module-27"
      lessons={MODULE_27.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-27"
      finalLabel="Back to Module 27"
    />
  );
}
