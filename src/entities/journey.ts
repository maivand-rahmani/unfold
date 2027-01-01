export type Journey = {
  slug: string;
  title: string;
  question: string;
  intro: string;
  /** Lesson slugs, each with why it follows the one before it. */
  stops: [slug: string, why: string][];
  lessons: string[];
};
