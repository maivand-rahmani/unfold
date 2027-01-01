import { DEFAULT_LOCALE, type Locale } from "./locales.ts";

/** The words of the platform chrome. Lessons keep their own words. */
const en = {
  atlas: "Atlas",
  journeys: "Journeys",
  library: "Library",
  search: "Search",
  home: "Unfold",
  unfoldLibrary: "Unfold Library",
  skipToContent: "Skip to content",
  learningModes: "Learning modes",
  watch: "Watch",
  explore: "Explore",
  understand: "Understand",
  play: "Play",
  pause: "Pause",
  replay: "Replay",
  previous: "Previous",
  next: "Next",
  step: "Step {n} of {total}",
  inThisExhibition: "In this exhibition",
  loading: "Opening the exhibition…",
  broken: "This exhibition could not open.",
  retry: "Try again",
};

export type Messages = typeof en;

/** Translations may be partial. A missing line falls back to English. */
const translations: Partial<Record<Locale, Partial<Messages>>> = {};

export const messagesFor = (locale: Locale = DEFAULT_LOCALE): Messages => ({
  ...en,
  ...translations[locale],
});

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, name) => String(values[name]));
