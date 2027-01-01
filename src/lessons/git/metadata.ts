import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "git",
  title: "Git: A Time Machine for Code",
  domain: "Software engineering",
  difficulty: "Intermediate",
  summary:
    "Follow divergent work and inspect how a merge brings it together.",
  concepts: ["Commits", "Branches", "Three-way merge"],
  color: "#994537",
  wall: "Branch, diverge, and merge history back together.",
  atlas: { in: "Across the distance", x: 1390, y: 1050 },
};
