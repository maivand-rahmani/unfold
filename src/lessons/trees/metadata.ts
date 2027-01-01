import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "trees",
  title: "Trees",
  domain: "Data structures",
  difficulty: "Introductory",
  summary:
    "Build a search tree and observe how insertion order reshapes the search.",
  concepts: ["Hierarchy", "Binary search trees", "Traversal"],
  color: "#496849",
  wall: "Same five keys, two shapes, very different searches.",
  atlas: { in: "Structures", x: 1320, y: 610 },
};
