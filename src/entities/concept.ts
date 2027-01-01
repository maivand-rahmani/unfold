import type { LessonMetadata } from "./lesson.ts";

export type Idea = { name: string; lesson: LessonMetadata };

/** Every idea in the collection, with the exhibition that teaches it. */
export const ideasOf = (lessons: LessonMetadata[]): Idea[] =>
  lessons
    .flatMap((lesson) => lesson.concepts.map((name) => ({ name, lesson })))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
