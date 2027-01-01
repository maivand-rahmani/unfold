import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "history",
  title: "The History of Computing",
  domain: "History",
  difficulty: "Introductory",
  summary:
    "Travel from mechanical calculation to programmable machines and learning systems.",
  concepts: ["Automation", "Stored programs", "Transistors"],
  color: "#a14c33",
  wall: "Two centuries of switching, from punched cards to learning.",
  atlas: { in: "Origins", x: 330, y: 310 },
};
