import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "sorting",
  title: "Sorting Algorithms",
  domain: "Algorithms",
  difficulty: "Introductory",
  summary:
    "Compare two ways of putting the same values in order.",
  concepts: ["Bubble sort", "Insertion sort", "Comparisons"],
  color: "#a75530",
  wall: "Each row is one pass. Watch disorder settle.",
  atlas: { in: "Structures", x: 1410, y: 290 },
};
