import type { Language } from "@/data/dictionary";

export const DEFAULT_LANGUAGE: Language = "fr";
export const LANGUAGE_SESSION_KEY = "renia-lang-session"; // session only: new tab/day starts French
export const OLD_LANGUAGE_KEYS = [
  "renia-lang",
  "renia-lang-v2",
  "renia-lang-v3",
  "renia-lang-v4",
  "lang",
  "language",
  "locale",
  "i18nextLng",
  "NEXT_LOCALE",
] as const;

export function isLanguage(value: unknown): value is Language {
  return value === "fr" || value === "en";
}
