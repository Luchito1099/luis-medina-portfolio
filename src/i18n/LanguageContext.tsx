import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Lang, type Dictionary } from './translations';

/** A text that exists in both languages. Used by every data file. */
export type Localized = Record<Lang, string>;

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dictionary;
  /** Pick the current language from a Localized value. */
  l: (value: Localized) => string;
}

const LanguageContext = createContext<Ctx | null>(null);
const KEY = 'lm.lang.v2';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch { /* storage may be unavailable */ }
  return 'es'; // Spanish is the default language.
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', translations[lang].meta.description);
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: translations[lang], l: (v) => v[lang] }),
    [lang, setLang],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
