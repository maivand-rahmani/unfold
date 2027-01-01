import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "memory",
  title: "How Memory Works",
  domain: "Fundamentals",
  difficulty: "Introductory",
  summary:
    "Allocate bytes and see what an address actually points to.",
  concepts: ["Addresses", "RAM", "Stack and heap"],
  color: "#66507a",
  wall: "Every byte has an address. See who claims which.",
  atlas: { in: "The machine", x: 700, y: 820 },
};
