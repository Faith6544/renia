import type { Language } from "@/data/dictionary";

export const DEFAULT_LANGUAGE: Language = "fr";
export const LANGUAGE_STORAGE_KEY = "renia-lang-v3";

export function isLanguage(value: unknown): value is Language {
  return value === "fr" || value === "en";
}
