import type { LessonMetadata } from "../../entities/lesson.ts";

export const metadata: LessonMetadata = {
  slug: "neural-networks",
  title: "Neural Networks",
  domain: "AI",
  difficulty: "Intermediate",
  summary:
    "Change weights and observe the decision made by a small network.",
  concepts: ["Weights", "Activation", "Predictions"],
  color: "#8d4764",
  wall: "Turn a weight and watch the decision move.",
  atlas: { in: "Intelligence", x: 2120, y: 990 },
};
