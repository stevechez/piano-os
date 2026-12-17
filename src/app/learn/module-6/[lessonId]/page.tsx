import { notFound } from "next/navigation";
import { getSubscriptionAccess } from "@/lib/auth/subscription";
import { ModuleLockedView } from "@/components/commerce/ModuleLockedView";
import {
  MODULE_6,
  MODULE_6_ID,
  getModuleLesson,
  getNextModuleLesson,
} from "@/features/curriculum/modules";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";

export function generateStaticParams() {
  return MODULE_6.lessons.map((lesson) => ({ lessonId: lesson.id }));
}

export default async function Module6LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  const lesson = getModuleLesson(MODULE_6_ID, lessonId);

  if (!lesson) {
    notFound();
  }

  const { isAuthenticated, hasActiveSubscription } = await getSubscriptionAccess();

  if (!hasActiveSubscription) {
    return (
      <ModuleLockedView
        moduleIndex={MODULE_6.index}
        moduleTitle={MODULE_6.title}
        lessonTitle={lesson.title}
        isAuthenticated={isAuthenticated}
        redirectTo={`/learn/module-6/${lessonId}`}
      />
    );
  }

  const next = getNextModuleLesson(MODULE_6_ID, lessonId);

  return (
    <LessonPlayer
      key={lesson.id}
      lesson={lesson}
      moduleId={MODULE_6_ID}
      basePath="/learn/module-6"
      lessons={MODULE_6.lessons}
      nextLessonId={next?.id}
      finalHref="/learn/module-6"
      finalLabel="Back to Module 6"
    />
  );
}
