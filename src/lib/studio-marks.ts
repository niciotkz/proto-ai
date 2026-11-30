// Progress marks of the course «Google AI Studio: от новичка до профи». They share the progress state
// with the other courses under the id "ai-studio"; the server accepts only the marks of real lessons
// and tasks. Only the skeleton is imported here, so the Worker carries no lesson plan or text.
import { STUDIO_ID, studioModules } from "@/content/ai-studio";

export const studioLessonMark = (lessonId: string) => `l:${lessonId}`;
export const studioQuizMark = (lessonId: string) => `q:${lessonId}`;
export const studioTaskMark = (lessonId: string, index: number) => `t:${lessonId}:${index + 1}`;

const allowed = new Set<string>();
for (const module of studioModules) {
  for (const [id, tasks] of module.lessons) {
    allowed.add(studioLessonMark(id));
    allowed.add(studioQuizMark(id));
    for (let i = 0; i < tasks; i++) allowed.add(studioTaskMark(id, i));
  }
}

export const isStudioId = (lessonId: string) => lessonId === STUDIO_ID;

export const isStudioMark = (lessonId: string, stepId: string) =>
  lessonId === STUDIO_ID && allowed.has(stepId);
