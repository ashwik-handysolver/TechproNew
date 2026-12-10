import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type Q = { items: string[]; add: (n: string) => void; remove: (n: string) => void; clear: () => void; has: (n: string) => boolean };
const Ctx = createContext<Q>({ items: [], add: () => {}, remove: () => {}, clear: () => {}, has: () => false });
const KEY = 'tp-quote';

/** The visitor's "quote list": machines they want details on, kept across pages and visits. */
export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(v) ? v.filter((x) => typeof x === 'string').slice(0, 12) : []; } catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ } }, [items]);
  const add = useCallback((n: string) => setItems((a) => (a.includes(n) ? a : [...a, n].slice(0, 12))), []);
  const remove = useCallback((n: string) => setItems((a) => a.filter((x) => x !== n)), []);
  const clear = useCallback(() => setItems([]), []);
  const value = useMemo<Q>(() => ({ items, add, remove, clear, has: (n) => items.includes(n) }), [items, add, remove, clear]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useQuote = () => useContext(Ctx);
