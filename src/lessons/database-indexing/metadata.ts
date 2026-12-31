import type { LessonMetadata } from "@/entities/lesson";

export const metadata: LessonMetadata = {
  slug: "database-indexing",
  title: "Database Indexing",
  domain: "Databases",
  summary:
    "Follow a query through a B+ tree and see how a database finds one record among many.",
  concepts: ["B+ trees", "Page reads", "Range scans", "SQL"],
  color: "#b54b31",
};
