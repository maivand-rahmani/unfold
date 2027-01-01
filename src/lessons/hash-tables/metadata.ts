import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "hash-tables",
  title: "How Hash Tables Work",
  domain: "Data structures",
  difficulty: "Intermediate",
  summary:
    "Map keys into buckets and see where collisions come from.",
  concepts: ["Buckets", "Collisions", "Load factor"],
  color: "#524ba0",
  wall: "Jump straight to a bucket, until two keys collide.",
  atlas: { in: "Structures", x: 1790, y: 380 },
};
