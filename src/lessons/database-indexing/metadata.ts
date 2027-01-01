import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "database-indexing",
  title: "Database Indexing",
  domain: "Databases",
  difficulty: "Intermediate",
  summary:
    "Follow a query through a B+ tree and see how a database finds one record among many.",
  concepts: ["B+ trees", "Page reads", "Range scans", "SQL"],
  color: "#b54b31",
  wall: "A scan reads page after page. A B+ tree walks straight to the right one. Follow both, then pay the cost of keeping the tree up to date.",
  atlas: { in: "Structures", x: 1680, y: 660 },
};
