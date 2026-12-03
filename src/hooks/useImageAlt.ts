"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

export function useImageAlt(path: string, fallback?: string): string {
  const { language } = useLanguage();

  return getImageAlt(path, language, fallback);
}
