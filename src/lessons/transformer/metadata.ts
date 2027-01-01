import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "transformer",
  title: "Inside a Transformer",
  domain: "AI",
  difficulty: "Advanced",
  summary:
    "Follow token vectors through a worked self-attention example.",
  concepts: ["Embeddings", "Attention", "Softmax"],
  color: "#554e88",
  wall: "See which words attend to which, in real numbers.",
  atlas: { in: "Intelligence", x: 2130, y: 1300 },
};
