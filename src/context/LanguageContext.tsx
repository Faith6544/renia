"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

import {
  dictionary,
  type Dictionary,
  type Language,
} from "@/data/dictionary";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_SESSION_KEY,
  OLD_LANGUAGE_KEYS,
  isLanguage,
} from "@/lib/language";
import { translations, type Translation } from "@/lib/translations";

type SiteTranslations = Dictionary & Translation;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: SiteTranslations;
};

const LANGUAGE_CHANGE_EVENT = "renia-language-change";

// In-memory fallback only (no localStorage). Default is always French.
let fallbackLanguage: Language = DEFAULT_LANGUAGE;
let didClearOldKeys = false;

function clearOldLanguageKeys() {
  if (didClearOldKeys || typeof window === "undefined") return;
  didClearOldKeys = true;
  for (const key of OLD_LANGUAGE_KEYS) {
    try { window.localStorage.removeItem(key); } catch {}
  }
}

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  clearOldLanguageKeys();
  try {
    const stored = window.sessionStorage.getItem(LANGUAGE_SESSION_KEY);
    if (isLanguage(stored)) return stored;
    return DEFAULT_LANGUAGE; // never browser language, never old keys
  } catch {
    return fallbackLanguage;
  }
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(LANGUAGE_CHANGE_EVENT, onChange);
}

function getServerLanguage(): Language {
  return DEFAULT_LANGUAGE;
}

function applyLanguageToDocument(next: Language) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = next;
  document.documentElement.setAttribute("data-lang", next);
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeToLanguage,
    readStoredLanguage,
    getServerLanguage,
  );

  useEffect(() => {
    applyLanguageToDocument(language);
  }, [language]);

  const setLanguageAndPersist = useCallback((next: Language) => {
    fallbackLanguage = next;
    applyLanguageToDocument(next);
    try {
      window.sessionStorage.setItem(LANGUAGE_SESSION_KEY, next);
    } catch {
      // session-only fallback in memory
    }
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageAndPersist(language === "en" ? "fr" : "en");
  }, [language, setLanguageAndPersist]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage: setLanguageAndPersist,
      toggleLanguage,
      t: { ...dictionary[language], ...translations[language] },
    }),
    [language, setLanguageAndPersist, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}

