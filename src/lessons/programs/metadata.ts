import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "programs",
  title: "How Programs Run",
  domain: "Languages and execution",
  difficulty: "Intermediate",
  summary:
    "Translate an expression into instructions and run it on a stack machine.",
  concepts: ["Compilation", "Bytecode", "Runtime"],
  color: "#83553a",
  wall: "Follow one line of source down to a stack machine.",
  atlas: { in: "The machine", x: 330, y: 1020 },
};
