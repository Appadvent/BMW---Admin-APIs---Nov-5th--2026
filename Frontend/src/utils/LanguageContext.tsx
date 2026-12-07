"use client";
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import en from "../locales/en.json";
import pl from "../locales/pl.json";

export type Language = "en" | "pl";
export type Translations = typeof en;

const STORAGE_KEY = "app_language";

function deepMergeWithFallback<T>(base: T, override: unknown): T {
  if (override === null || override === undefined) {
    return base;
  }
  if (typeof base !== "object" || base === null || Array.isArray(base)) {
    return (typeof override === typeof base ? override : base) as T;
  }
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  const overrideObj = typeof override === "object" && !Array.isArray(override)
    ? (override as Record<string, unknown>)
    : {};

  for (const key of Object.keys(result)) {
    if (key in overrideObj) {
      result[key] = deepMergeWithFallback(result[key], overrideObj[key]);
    }
  }
  return result as T;
}

const translations: Record<Language, Translations> = {
  en,
  pl: deepMergeWithFallback(en, pl),
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: translations.en,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "pl") {
        setLanguageState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "en";
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language] ?? translations.en,
    }),
    [language, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
