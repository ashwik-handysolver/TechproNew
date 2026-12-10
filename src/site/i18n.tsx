import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Lang } from './route';
import { FR } from './fr';

export const LANG_KEY = 'tp-lang';
type Ctx = { lang: Lang; t: (s: string) => string; spec: (s: string) => string };
const I18n = createContext<Ctx>({ lang: 'en', t: (s) => s, spec: (s) => s });

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<Ctx>(() => {
    const t = (s: string) => {
      if (lang === 'en') return s;
      const hit = FR[s];
      if (hit === undefined && import.meta.env.DEV && s.trim()) console.warn('[i18n] missing FR:', s);
      return hit ?? s;
    };
    // "Travel: 3.5m x 2m" → translate the label only
    const spec = (s: string) => {
      const i = s.indexOf(': ');
      return i > 0 ? `${t(s.slice(0, i))}: ${s.slice(i + 2)}` : t(s);
    };
    return { lang, t, spec };
  }, [lang]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}
export const useI18n = () => useContext(I18n);
