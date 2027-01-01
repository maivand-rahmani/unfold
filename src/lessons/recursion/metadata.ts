import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "recursion",
  title: "Understanding Recursion",
  domain: "Algorithms",
  difficulty: "Intermediate",
  summary:
    "Follow calls into a smaller problem and watch the results return.",
  concepts: ["Call stack", "Base case", "Termination"],
  color: "#835565",
  wall: "A function calls itself, waits, and unwinds.",
  atlas: { in: "Structures", x: 1080, y: 500 },
};
