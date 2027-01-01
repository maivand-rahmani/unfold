export type LessonMetadata = {
  slug: string;
  title: string;
  domain: string;
  difficulty: "Introductory" | "Intermediate" | "Advanced";
  summary: string;
  concepts: string[];
  /** Extra search words. */
  tags?: string[];
  color: string;
  /** What a visitor will see happen, written for the wall label. */
  wall: string;
  /** Position on the Atlas, in map units. The domain decides the territory. */
  atlas: { x: number; y: number };
};
