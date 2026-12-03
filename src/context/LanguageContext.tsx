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
  LANGUAGE_STORAGE_KEY,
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

// Used only when localStorage is unavailable, so the switch still works.
let fallbackLanguage: Language = DEFAULT_LANGUAGE;

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;

  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguage(stored)) return stored;
    // Nothing valid is saved under the current key. Never use an old key or
    // the browser language, so French stays the default.
    return fallbackLanguage;
  } catch {
    // Storage can be blocked (private mode / restricted permissions).
    return fallbackLanguage;
  }
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, onChange);
  };
}

// The server always renders French; the stored choice is applied after
// hydration when useSyncExternalStore reads the client snapshot.
function getServerLanguage(): Language {
  return DEFAULT_LANGUAGE;
}

function applyLanguageToDocument(next: Language) {
  if (typeof document === "undefined") return;

  const pending = document.documentElement.getAttribute("data-language-pending");

  document.documentElement.lang = next;
  document.documentElement.setAttribute("data-language", next);

  // Reveal the page only once React renders the same language that the
  // pre-paint script resolved. This keeps the French SSR text hidden while a
  // saved English choice is being applied.
  if (pending === next) {
    document.documentElement.removeAttribute("data-language-pending");
  }
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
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
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Keep the in-memory fallback when storage is unavailable.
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
      t: {
        ...dictionary[language],
        ...translations[language],
      },
    }),
    [language, setLanguageAndPersist, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
