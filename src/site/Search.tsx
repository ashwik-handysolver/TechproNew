import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CornerDownLeft, Globe, Mail, Moon, Phone, Search as SearchIcon, Sun } from 'lucide-react';
import { GALLERY, GALLERY_CATS, MACHINE_GROUPS, NAV, SERVICE_GROUPS, SITE, type Go, type PageId } from './data';
import { useI18n } from './i18n';
import { bus } from './bus';
import type { Theme } from './Layout';
import { ease } from './ui';

type Hit = { id: string; group: string; title: string; sub?: string; run: () => void };

export function SearchPalette({ onClose, go, onLang, onTheme, theme }: { onClose: () => void; go: Go; onLang: () => void; onTheme: () => void; theme: Theme }) {
  const { t, lang } = useI18n();
  const [q, setQ] = useState('');
  const [cur, setCur] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); document.body.style.overflow = 'hidden'; return () => { document.body.style.overflow = ''; }; }, []);

  const index = useMemo<(Hit & { hay: string })[]>(() => {
    const done = (f: () => void) => () => { onClose(); f(); };
    const mk = (id: string, group: string, en: string, sub: string | undefined, run: () => void): Hit & { hay: string } => ({ id, group: t(group), title: t(en), sub: sub ? t(sub) : undefined, run: done(run), hay: `${en} ${t(en)} ${sub ?? ''} ${sub ? t(sub) : ''}`.toLowerCase() });
    const list: (Hit & { hay: string })[] = [];
    [{ id: 'home' as PageId, label: 'Home' }, ...NAV].forEach((n) => list.push(mk('p-' + n.id, 'Pages', n.label, undefined, () => go(n.id))));
    list.push(mk('p-privacy', 'Pages', 'Privacy Policy', undefined, () => go('privacy')), mk('p-terms', 'Pages', 'Terms of Use', undefined, () => go('terms')));
    MACHINE_GROUPS.forEach((g) => g.machines.forEach((m) => list.push(mk('m-' + m.name, 'Machines', m.name, m.specs.join(' · '), () => { bus.machine = m.name; go('machines'); }))));
    SERVICE_GROUPS.forEach((g) => g.items.forEach((s) => list.push(mk('s-' + s.t, 'Services', s.t, g.title, () => go('services')))));
    GALLERY_CATS.forEach((c) => list.push(mk('gc-' + c.id, 'Gallery', c.label, undefined, () => { bus.gallery = c.label; go('gallery'); })));
    GALLERY.filter((g) => g.cap).forEach((g) => list.push(mk('g-' + g.key, 'Gallery', g.cap, undefined, () => { bus.gallery = g.cap; go('gallery'); })));
    list.push(
      mk('a-call', 'Actions', 'Call', SITE.phone, () => { window.location.href = `tel:${SITE.phone.replace(/\D/g, '')}`; }),
      mk('a-mail', 'Actions', 'Email Address', SITE.email, () => { window.location.href = `mailto:${SITE.email}`; }),
      mk('a-lang', 'Actions', lang === 'en' ? 'Français' : 'English', undefined, onLang),
      mk('a-theme', 'Actions', theme === 'dark' ? 'Light mode' : 'Dark mode', undefined, onTheme),
    );
    return list;
  }, [t, lang, theme, go, onClose, onLang, onTheme]);

  const hits = useMemo(() => {
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!toks.length) return index.filter((h) => h.id.startsWith('p-') && !h.id.includes('privacy') && !h.id.includes('terms')).concat(index.filter((h) => h.id.startsWith('a-')));
    const per: Record<string, number> = {};
    return index.filter((h) => toks.every((k) => h.hay.includes(k))).filter((h) => (per[h.group] = (per[h.group] ?? 0) + 1) <= 6);
  }, [q, index]);
  useEffect(() => setCur(0), [q]);
  useEffect(() => { document.querySelector(`[data-hit="${cur}"]`)?.scrollIntoView({ block: 'nearest' }); }, [cur]);

  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setCur((c) => Math.min(c + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCur((c) => Math.max(c - 1, 0)); }
    else if (e.key === 'Enter') hits[cur]?.run();
  };
  let lastGroup = '';
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="safe-top fixed inset-0 z-[90] flex items-start justify-center bg-black/70 px-3 pt-[8vh] backdrop-blur-sm" onClick={onClose} role="dialog" aria-modal="true" aria-label={t('Search the site')}>
      <motion.div initial={{ y: -16, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: -16, scale: 0.97 }} transition={{ duration: 0.3, ease }} onClick={(e) => e.stopPropagation()} onKeyDown={key}
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white text-navy shadow-2xl ring-1 ring-black/10">
        <div className="flex items-center gap-3 border-b border-navy/10 px-5">
          <SearchIcon className="h-5 w-5 shrink-0 text-navy/50" aria-hidden="true" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search machines, services, photos…')} aria-label={t('Search the site')} role="combobox" aria-expanded="true" aria-controls="search-list" aria-activedescendant={hits[cur] ? `hit-${cur}` : undefined}
            className="h-14 w-full bg-transparent text-[16px] outline-none placeholder:text-navy/40" />
          <button onClick={onClose} className="mono hidden shrink-0 rounded-md border border-navy/15 px-2 py-1 text-[10px] text-navy/50 sm:block cursor-pointer">ESC</button>
        </div>
        <ul id="search-list" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {hits.length === 0 && <li className="px-4 py-10 text-center text-navy/50">{t('No results found.')}</li>}
          {hits.map((h, i) => {
            const head = h.group !== lastGroup ? (lastGroup = h.group) : '';
            return (
              <li key={h.id} role="presentation">
                {head && <p className="mono px-4 pb-1 pt-3 text-[10px] uppercase text-brand">{head}</p>}
                <button id={`hit-${i}`} data-hit={i} role="option" aria-selected={i === cur} onMouseMove={() => setCur(i)} onClick={h.run}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer ${i === cur ? 'bg-brand/10' : ''}`}>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy/60">
                    {h.id === 'a-call' ? <Phone className="h-4 w-4" /> : h.id === 'a-mail' ? <Mail className="h-4 w-4" /> : h.id === 'a-lang' ? <Globe className="h-4 w-4" /> : h.id === 'a-theme' ? (theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />) : <SearchIcon className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{h.title}</span>{h.sub && <span className="block truncate text-xs text-navy/50">{h.sub}</span>}</span>
                  {i === cur && <CornerDownLeft className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      </motion.div>
    </motion.div>
  );
}
