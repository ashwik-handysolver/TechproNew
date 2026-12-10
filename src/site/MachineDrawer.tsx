import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, ClipboardList, Plus, X } from 'lucide-react';
import { img, type Go, type Machine } from './data';
import { useI18n } from './i18n';
import { useQuote } from './quote';
import { Button, ease } from './ui';

export function MachineDrawer({ m, cover, onClose, go }: { m: Machine; cover: string; onClose: () => void; go: Go }) {
  const { t, spec } = useI18n();
  const quote = useQuote();
  const inList = quote.has(m.name);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={t(m.name)}>
      <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.5, ease }} onClick={(e) => e.stopPropagation()}
        className="safe-top safe-bottom relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-teal-950 text-white shadow-2xl">
        <button onClick={onClose} aria-label={t('Close')} className="glass absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full cursor-pointer hover:bg-white/15"><X className="h-5 w-5" /></button>
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
          <div className="aurora"><i /><i /><i /></div>
          {m.img
            ? <img src={img(m.img)} alt={t(m.name)} className="relative h-full w-full object-contain p-8" />
            : <img src={img(cover)} alt={t(m.name)} className="relative h-full w-full object-cover opacity-80" />}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-teal-950 to-transparent" />
        </div>
        <div className="flex flex-1 flex-col px-6 pb-8 sm:px-9">
          <p className="mono text-[11px] uppercase text-brand">{t('Specifications')}</p>
          <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{t(m.name)}</h2>
          <ul className="mt-6">
            {m.specs.map((s) => {
              const text = spec(s); const i = text.indexOf(': ');
              return i > 0
                ? <li key={s} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3 text-sm"><span className="mono text-[11px] uppercase text-white/45">{text.slice(0, i)}</span><span className="text-right text-white/90">{text.slice(i + 2)}</span></li>
                : <li key={s} className="flex items-center gap-2 border-b border-white/10 py-3 text-sm text-white/85"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" />{text}</li>;
            })}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <button onClick={() => (inList ? quote.remove(m.name) : quote.add(m.name))} aria-pressed={inList}
              className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 text-sm font-semibold transition-colors cursor-pointer ${inList ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300' : 'border-white/25 text-white hover:bg-white/10'}`}>
              {inList ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{inList ? t('Added to quote') : t('Add to quote')}
            </button>
            <Button onClick={() => { onClose(); go('contact', m.name); }}><span className="inline-flex items-center gap-2"><ClipboardList className="h-4 w-4" />{t('Request a quote')}</span></Button>
          </div>
        </div>
      </motion.aside>
    </motion.div>
  );
}
