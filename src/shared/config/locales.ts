/** English first. Russian, Persian and Turkish are planned. */
export const LOCALES = ["en", "ru", "fa", "tr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const directionOf = (locale: Locale) => (locale === "fa" ? "rtl" : "ltr");
