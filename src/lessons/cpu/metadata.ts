import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "cpu",
  title: "Inside a CPU",
  domain: "Hardware and foundations",
  difficulty: "Introductory",
  summary:
    "Follow 5 + 3 from a line of code down to four transistors, and back.",
  concepts: ["Registers", "Instructions", "Program counter", "Logic gates"],
  color: "#466462",
  wall: "How a piece of silicon turns instructions into computation.",
  atlas: { x: 420, y: 720 },
};
