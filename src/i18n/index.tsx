// The website in Spanish or English.
//
// Every piece of text lives in a messages file (src/i18n/messages) as an
// { en, es } pair, side by side. The Spanish half is type-checked against the
// English one: a missing or misnamed key fails the build.
//
// Lists (modules, team, stats…) are matched by position: the 3rd Spanish item
// translates the 3rd English one. Add, remove or reorder them in both
// languages together.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "es";
export const LANGS: Lang[] = ["es", "en"];

const KEY = "sevra.lang";

function detect(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* storage blocked: fall through to the browser's language */
  }
  const prefs = typeof navigator !== "undefined" ? navigator.languages ?? [navigator.language] : [];
  for (const p of prefs) {
    const base = (p ?? "").toLowerCase().split("-")[0];
    if (base === "es") return "es";
    if (base === "en") return "en";
  }
  return "en";
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void };
const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* the choice just won't survive a reload */
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

/** Declares a component's text in both languages. `es` must match `en` key for key. */
export function defineMessages<T>(m: { en: T; es: NoInfer<T> }): { en: T; es: T } {
  return m;
}

/** The current language's half of a messages pair. */
export function useMessages<T>(m: { en: T; es: T }): T {
  return m[useLang().lang];
}
