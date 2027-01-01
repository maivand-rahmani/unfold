import type { Locale } from "../shared/config/locales.ts";

/** The words of a catalog entry, which may be translated lesson by lesson. */
type Words = "title" | "summary" | "concepts" | "wall";

export type LessonMetadata = {
  slug: string;
  title: string;
  domain: string;
  difficulty: "Introductory" | "Intermediate" | "Advanced";
  summary: string;
  concepts: string[];
  translations?: Partial<Record<Locale, Partial<Pick<LessonMetadata, Words>>>>;
  /** Extra search words. */
  tags?: string[];
  color: string;
  /** What a visitor will see happen, written for the wall label. */
  wall: string;
  /** Position on the Atlas, in map units. The domain decides the territory. */
  atlas: { x: number; y: number };
};

/** A missing translation falls back to English. Slugs and links never change. */
export const localise = (lesson: LessonMetadata, locale: Locale): LessonMetadata => ({
  ...lesson,
  ...lesson.translations?.[locale],
});
