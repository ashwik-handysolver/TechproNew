import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { img } from './data';
import { useI18n } from './i18n';

export const ease = [0.22, 1, 0.36, 1] as const;
export const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function Reveal({ children, delay = 0, y = 32, className = '', blur = true }: { children: ReactNode; delay?: number; y?: number; className?: string; blur?: boolean }) {
  return (
    <motion.div className={className} initial={blur ? { opacity: 0, y, filter: 'blur(8px)' } : { opacity: 0, y }} whileInView={blur ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  );
}

export function SplitHeading({ text, className = '', as: Tag = 'h2', delay = 0 }: { text: string; className?: string; as?: 'h1' | 'h2' | 'h3'; delay?: number }) {
  const M = motion[Tag];
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} transition={{ staggerChildren: 0.055, delayChildren: delay }} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]" aria-hidden="true">
          <motion.span className="inline-block" variants={{ hidden: { y: '115%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { duration: 0.9, ease } } }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </M>
  );
}

export function CountUp({ to, suffix = '', plain = false }: { to: number; suffix?: string; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{plain ? v : v.toLocaleString()}{suffix}</span>;
}

export function Button({ children, onClick, variant = 'brand', className = '', arrow = true, type = 'button' }: { children: ReactNode; onClick?: () => void; variant?: 'brand' | 'ghost' | 'dark' | 'light'; className?: string; arrow?: boolean; type?: 'button' | 'submit' }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e: MouseEvent<HTMLButtonElement>) => {
    if (!canHover()) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.2);
    y.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const styles = {
    brand: 'bg-brand text-white shadow-[0_10px_40px_-10px_rgba(238,43,54,.7)] hover:bg-brand-dark',
    dark: 'bg-ink text-white hover:bg-teal-800',
    light: 'bg-white text-navy hover:bg-white/90',
    ghost: 'glass text-white hover:bg-white/15',
  }[variant];
  return (
    <motion.button type={type} onClick={onClick} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: sx, y: sy }} whileTap={{ scale: 0.96 }}
      className={`btn-sweep group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles} ${className}`}>
      <span className="relative">{children}</span>
      {arrow && <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1"><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></span>}
    </motion.button>
  );
}

/** Card with a cursor-tracking red spotlight border (2027 "glow edge") */
export function Spot({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'li' }) {
  const M = motion[Tag];
  return (
    <M
      className={`spot ${className}`}
      onMouseMove={(e: MouseEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </M>
  );
}

export function Tilt({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  return (
    <motion.div style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onMouseMove={(e) => { if (!canHover()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * max); rx.set(-((e.clientY - r.top) / r.height - 0.5) * max); }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }} className={className}>
      {children}
    </motion.div>
  );
}

/** Responsive, lazy, fade-in photo using the optimised WebP set */
export function Photo({ k, alt, className = '', imgClass = '', parallax = 0, small = false, eager = false, style }: { k: string; alt: string; className?: string; imgClass?: string; parallax?: number; small?: boolean; eager?: boolean; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-parallax, parallax]);
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} style={style} className={`${/\babsolute\b/.test(className) ? '' : 'relative'} overflow-hidden bg-teal-900 ${loaded ? '' : 'shimmer'} ${className}`}>
      <motion.img
        src={img(k, small)}
        srcSet={small ? undefined : `${img(k, true)} 720w, ${img(k)} 1920w`}
        sizes="(max-width: 768px) 100vw, 50vw"
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={parallax ? { y, scale: 1.14 } : undefined}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClass}`}
      />
    </div>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mono inline-flex items-center gap-3 text-[11px] font-semibold uppercase ${light ? 'text-white/70' : 'text-brand'}`}>
      <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand" /></span>
      {children}
    </p>
  );
}

export function Marquee({ items, dark = true }: { items: string[]; dark?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`marquee overflow-hidden border-y py-5 ${dark ? 'border-white/10 bg-teal-950 text-white/70' : 'border-navy/10 bg-mist text-navy/70'}`}>
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-lg font-semibold sm:text-xl">{t}<span className="h-1.5 w-1.5 rotate-45 bg-brand" /></span>
        ))}
      </div>
    </div>
  );
}

export function OutlineMarquee({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <div className={`marquee overflow-hidden py-6 sm:py-10 ${dark ? 'bg-teal-950' : 'bg-white'}`} aria-hidden="true">
      <div className="marquee-rev flex w-max whitespace-nowrap font-display text-[clamp(3rem,10vw,8rem)] font-extrabold uppercase leading-none" style={{ WebkitTextStroke: `1.5px ${dark ? 'rgba(255,255,255,.18)' : 'rgba(15,27,33,.2)'}`, color: 'transparent' }}>
        {[0, 1, 2, 3].map((i) => <span key={i} className="px-6">{text} <span className="text-brand">✦</span></span>)}
      </div>
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image, count }: { eyebrow: string; title: string; text?: string; image: string; count?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0.1]);
  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-teal-950 pb-16 pt-36 text-white sm:pb-24 sm:pt-48">
      <motion.img src={img(image)} alt="" style={{ y, opacity: o }} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-teal-950/70 via-teal-950/80 to-teal-950" />
      <div className="aurora -z-10"><i /><i /><i /></div>
      <div className="blueprint absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal><Eyebrow light>{eyebrow}</Eyebrow></Reveal>
        <SplitHeading as="h1" text={title} className="mt-5 max-w-5xl text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]" delay={0.1} />
        {text && <Reveal delay={0.35}><p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{text}</p></Reveal>}
        {count && <Reveal delay={0.5}><p className="mono mt-8 text-[11px] uppercase text-white/50">{count}</p></Reveal>}
      </div>
    </section>
  );
}

export function Process({ steps, long }: { steps: { n: string; title: string; text: string }[]; long?: string[] }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <div ref={ref} className="relative">
      <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/15 lg:block"><motion.div style={{ width: w }} className="h-full bg-gradient-to-r from-brand to-orange-400" /></div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <Spot className="glass h-full rounded-3xl p-6">
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-teal-950 font-display text-lg font-bold text-white">{s.n}</div>
              <p className="mono mt-6 text-[11px] uppercase text-brand">{t('Step')}</p>
              <h3 className="mt-1 text-xl font-bold">{t(s.title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{t(long ? long[i] : s.text)}</p>
            </Spot>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function CtaBand({ go, label = 'Contact Us', question = false }: { go: (p: 'contact') => void; label?: string; question?: boolean }) {
  const { t } = useI18n();
  return (
    <section className="relative isolate overflow-hidden bg-teal-950 px-6 py-6 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-[#c61c27] to-[#7d0f17] px-6 py-16 text-white sm:rounded-[2.5rem] sm:px-14 sm:py-24">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[44px] border-white/10 spin-slow" />
        <div className="blueprint absolute inset-0 opacity-50" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            {question ? (
              <>
                <SplitHeading text={t('Have any Question?')} className="max-w-3xl text-3xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl" />
                <p className="mt-5 max-w-xl text-lg text-white/85">{t("We're here to help. Fill out the form, and our team will get back to you soon.")}</p>
              </>
            ) : (
              <>
                <Eyebrow light>{t('Start Your Project')}</Eyebrow>
                <SplitHeading text={t('Metallurgical products of the highest class')} className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl" />
              </>
            )}
          </div>
          <Button variant="light" onClick={() => go('contact')}>{t(label)}</Button>
        </div>
      </div>
    </section>
  );
}

export function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 });
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!canHover()) return;
    setOn(true);
    const m = (e: globalThis.MouseEvent) => { x.set(e.clientX - 200); y.set(e.clientY - 200); };
    window.addEventListener('mousemove', m, { passive: true });
    return () => window.removeEventListener('mousemove', m);
  }, [x, y]);
  if (!on) return null;
  return <motion.div aria-hidden="true" style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[5] h-[400px] w-[400px] rounded-full bg-brand/[0.07] blur-3xl" />;
}

export function Preloader({ logo }: { logo: string }) {
  const { t } = useI18n();
  const [show, setShow] = useState(() => typeof window !== 'undefined' && !sessionStorage.getItem('tp-seen'));
  useEffect(() => {
    if (!show) return;
    sessionStorage.setItem('tp-seen', '1');
    const t = setTimeout(() => setShow(false), 1000);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease }} style={{ clipPath: 'inset(0 0 0% 0)' }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-teal-950" aria-hidden="true">
          <div className="aurora"><i /><i /><i /></div>
          <motion.img src={logo} alt="" initial={{ opacity: 0, scale: 0.85, filter: 'blur(12px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease }} className="relative h-24 w-auto sm:h-32" />
          <div className="relative h-px w-48 overflow-hidden bg-white/15"><motion.div initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 0.9, ease: 'easeInOut' }} className="h-full bg-brand" /></div>
          <p className="mono relative text-[11px] uppercase text-white/50">{t('Precision. Partnership. Performance.')}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
