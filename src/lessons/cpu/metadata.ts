import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "cpu",
  title: "Inside a CPU",
  domain: "Computer architecture",
  difficulty: "Introductory",
  summary:
    "Follow a small program through fetch, decode, and execute.",
  concepts: ["Registers", "Instructions", "Program counter"],
  color: "#466462",
  wall: "Fetch, decode, execute, one instruction at a time.",
  atlas: { in: "The machine", x: 420, y: 720 },
};
