import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "distributed-systems",
  title: "How Distributed Systems Work",
  domain: "System architecture",
  difficulty: "Advanced",
  summary:
    "Change replica latency and availability to observe when a quorum acknowledges a write.",
  concepts: ["Replication", "Quorum", "Availability"],
  color: "#43645a",
  wall: "Take a replica offline and see what survives.",
  atlas: { in: "Across the distance", x: 1715, y: 1290 },
};
