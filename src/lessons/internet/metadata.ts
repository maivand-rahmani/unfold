import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "internet",
  title: "How the Internet Works",
  domain: "Networking",
  difficulty: "Introductory",
  summary:
    "Follow a web request from name resolution to the returning response.",
  concepts: ["DNS", "HTTPS", "Packets"],
  color: "#336775",
  wall: "A request, wrapped in layers, crosses the world.",
  atlas: { in: "Across the distance", x: 1080, y: 1300 },
};
