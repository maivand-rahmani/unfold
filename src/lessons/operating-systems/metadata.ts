import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "operating-systems",
  title: "How Operating Systems Work",
  domain: "Operating systems",
  difficulty: "Intermediate",
  summary:
    "Time-slice a processor among runnable processes.",
  concepts: ["Scheduling", "Round robin", "Time quantum"],
  color: "#655744",
  wall: "Three processes take turns on one processor.",
  atlas: { in: "The machine", x: 640, y: 1130 },
};
