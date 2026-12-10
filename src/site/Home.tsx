import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, Cog, Factory, Gauge } from 'lucide-react';
import { CAPABILITIES, FEATURES, HERO, HERO_MACHINES, HOME_MACHINES, WHY, img, type Go, type PageId } from './data';
import { useI18n } from './i18n';
import { Button, CtaBand, Eyebrow, Photo, Reveal, SplitHeading, Spot, Tilt, canHover, ease } from './ui';

const FEATURE_ICONS = [Gauge, Factory, Cog];

function Hero({ go }: { go: Go }) {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 600], [0.3, 0.05]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 80, damping: 18 });
  const smy = useSpring(my, { stiffness: 80, damping: 18 });
  const mX = useTransform(smx, (v) => v * 26);
  const mY = useTransform(smy, (v) => v * 18);
  const rot = useTransform(smx, (v) => v * 5);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % HERO_MACHINES.length), 6500);
    return () => clearInterval(t);
  }, []);
  const v = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
  return (
    <section
      className="relative isolate flex min-h-screen-d items-center overflow-hidden bg-teal-950 text-white"
      onMouseMove={(e) => { if (!canHover()) return; mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); }}
    >
      <motion.img src={img('sliderBanner')} alt="" style={{ y: bgY, opacity: fade }} className="absolute inset-0 -z-10 h-[115%] w-full object-cover mix-blend-screen" />
      <div className="aurora -z-10"><i /><i /><i /></div>
      <div className="blueprint absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-teal-950 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pb-36 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-10">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12, delayChildren: 0.1 }} className="relative z-10 max-w-2xl">
          <motion.p variants={v} transition={{ duration: 0.7, ease }} className="glass mono inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />{t(HERO.kicker)}
          </motion.p>
          <h1 className="mt-6 text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
            {t(HERO.title).split(' ').map((w, k) => (
              <span key={k} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span className="inline-block" variants={{ hidden: { y: '115%' }, show: { y: 0 } }} transition={{ duration: 0.9, ease, delay: k * 0.07 }}>
                  <span className={k < 1 ? 'text-gradient-brand' : 'text-gradient'}>{w}</span>&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p variants={v} transition={{ duration: 0.8, ease }} className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{t(HERO.body)}</motion.p>
          <motion.p variants={v} transition={{ duration: 0.8, ease }} className="mt-5 font-display text-lg font-bold sm:text-xl">{t(HERO.cta)}</motion.p>
          <motion.div variants={v} transition={{ duration: 0.8, ease }} className="mt-8"><Button onClick={() => go('contact')}>{t('Get In Touch')}</Button></motion.div>
        </motion.div>

        {/* Product stage */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl lg:max-w-none">
          <div className="absolute inset-[6%] rounded-full border border-white/10 spin-slow" />
          <div className="absolute inset-[18%] rounded-full border border-dashed border-brand/40 spin-slow [animation-direction:reverse]" />
          <div className="absolute inset-[22%] rounded-full bg-brand/25 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.img
              key={HERO_MACHINES[i]}
              src={img(HERO_MACHINES[i])}
              alt={t('TechPro machine')}
              initial={{ opacity: 0, scale: 0.88, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.06, y: -20 }}
              transition={{ duration: 0.8, ease }}
              style={{ x: mX, y: mY, rotate: rot }}
              className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,.6)]"
            />
          </AnimatePresence>
        </div>

        <div className="absolute bottom-24 left-6 flex items-center gap-2 sm:gap-3 lg:bottom-28 lg:left-10" role="tablist" aria-label={t('Hero slides')}>
          {HERO_MACHINES.map((_, k) => (
            <button key={k} role="tab" aria-selected={k === i} aria-label={`${t('Slide')} ${k + 1}`} onClick={() => setI(k)} className="group relative h-10 w-12 cursor-pointer sm:w-16">
              <span className="absolute inset-x-0 top-1/2 h-0.5 rounded bg-white/20" />
              {k === i && <motion.span key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6.5, ease: 'linear' }} className="absolute inset-x-0 top-1/2 h-0.5 origin-left rounded bg-brand" />}
            </button>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export function Home({ go }: { go: Go }) {
  const { t, spec } = useI18n();
  return (
    <>
      <Hero go={go} />

      {/* Three feature highlights, overlapping the hero edge */}
      <section className="relative z-10 -mt-24 px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {FEATURES.map((f, k) => {
            const Icon = FEATURE_ICONS[k];
            return (
              <Reveal key={f.title} delay={k * 0.1}>
                <Spot className="glass-light group h-full rounded-3xl bg-white/85 p-7 shadow-2xl shadow-black/20">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_10px_30px_-8px_rgba(238,43,54,.8)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Icon className="h-7 w-7" /></span>
                  <h3 className="mt-5 text-xl font-bold leading-snug text-navy">{t(f.title)}</h3>
                  <p className="mt-2 text-navy/65">{t(f.text)}</p>
                </Spot>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-mist">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <Reveal>
            <div className="relative pb-16 pr-10 sm:pr-16">
              <Photo k="shop1" alt={t('Building Quality Industrial')} parallax={30} className="aspect-[4/5] rounded-[2rem] sm:rounded-[2.5rem]" eager />
              <span className="glass-light float absolute left-4 top-4 rounded-full px-4 py-2 text-sm font-semibold shadow-xl sm:left-6 sm:top-6">{t('Building Quality Industrial')}</span>
              <div className="absolute bottom-0 right-0 w-[55%]">
                <Tilt><Photo k="shop2" small alt={t('Quality Control System')} className="aspect-[4/3] rounded-3xl border-4 border-mist shadow-2xl" /></Tilt>
                <span className="glass-light absolute -left-6 bottom-4 rounded-full px-4 py-2 text-xs font-semibold shadow-xl sm:text-sm">{t('Quality Control System')}</span>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal><Eyebrow>{t('Who We Are')}</Eyebrow></Reveal>
            <SplitHeading text={t('Independent. Reliable. Machining with Purpose.')} className="mt-5 text-3xl font-extrabold leading-[1.05] sm:text-5xl" />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-navy/75">{t('Since 2006, TechPro Industries has delivered precision machining and fabrication for Canada’s steel, mining, power, and automation sectors.')}</p>
              <h3 className="mt-8 text-xl font-bold">{t('What’s Next')}</h3>
              <p className="mt-2 leading-relaxed text-navy/70">{t('As we look ahead, TechPro is committed to expanding into automation and advanced manufacturing technologies — positioning ourselves at the forefront of smart, efficient production. Our focus remains on helping OEMs, Tier 1 suppliers, and engineering firms tackle tomorrow’s challenges with dependable, forward-thinking solutions.')}</p>
              <p className="mt-4 font-semibold">{t('We’re not just building parts — we’re building trust, performance, and long-term partnerships.')}</p>
              <div className="mt-8"><Button variant="dark" onClick={() => go('about')}>{t('Explore More')}</Button></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow>{t('Our Specialized Capabilities')}</Eyebrow></Reveal>
          <SplitHeading text={t('Built to serve every industrial need.')} className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.05] sm:text-5xl" />
          <Reveal delay={0.15}><p className="mt-5 max-w-2xl text-lg text-navy/70">{t('We tackle industry’s toughest machining demands —empowering innovation with scalable, high-performance manufacturing solutions.')}</p></Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {CAPABILITIES.map((c, k) => (
              <Reveal key={c.n} delay={k * 0.1}>
                <button onClick={() => go('services')} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] text-left cursor-pointer lg:aspect-[3/4]">
                  <Photo k={c.img} alt={t(c.title)} className="absolute inset-0 h-full w-full" imgClass="group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/30 to-transparent" />
                  <span className="mono absolute left-6 top-6 text-[11px] text-white/80">{c.n}</span>
                  <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand"><ArrowUpRight className="h-5 w-5" /></span>
                  <span className="absolute inset-x-6 bottom-6 font-display text-2xl font-bold leading-tight text-white sm:text-[1.7rem]">{t(c.title)}</span>
                </button>
              </Reveal>
            ))}
          </div>
          <div className="mt-10"><Button onClick={() => go('services')}>{t('Explore More')}</Button></div>
        </div>
      </section>

      {/* Why */}
      <section className="relative isolate overflow-hidden bg-teal-950 py-20 text-white sm:py-28">
        <img src={img('featuresBg', true)} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" loading="lazy" />
        <div className="aurora -z-10"><i /><i /><i /></div>
        <div className="mx-auto grid max-w-7xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {WHY.map((w, k) => (
            <Reveal key={w.n} delay={(k % 3) * 0.08}>
              <Spot className="glass group h-full rounded-3xl p-7 sm:p-8">
                <span className="mono inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-brand/40 bg-brand/10 px-3 text-xs font-bold text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">{w.n}</span>
                <h3 className="mt-5 text-xl font-bold">{t(w.title)}</h3>
                <p className="mt-2 text-white/60">{t(w.text)}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand go={go} label="Explore More" />

      {/* Machines */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow>{t('Our Machines')}</Eyebrow></Reveal>
          <SplitHeading text={t('Discover the future of factories and industries')} className="mt-5 max-w-3xl text-3xl font-extrabold leading-[1.05] sm:text-5xl" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {HOME_MACHINES.map((m, k) => (
              <Reveal key={m.name} delay={k * 0.1}>
                <Tilt className="h-full">
                  <Spot className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-teal-950 text-white">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div className="aurora"><i /><i /><i /></div>
                      <img src={img(m.img!, true)} alt={m.name} loading="lazy" className="relative h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="text-lg font-bold leading-snug">{m.name}</h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {m.specs.map((s) => <li key={s} className="mono rounded-full border border-white/15 px-3 py-1 text-[10.5px] text-white/75">{spec(s)}</li>)}
                      </ul>
                      <button onClick={() => go('contact', m.name)} className="btn-sweep relative mt-7 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><span className="relative">{t('Get details')}</span> <ArrowUpRight className="relative h-4 w-4" /></button>
                    </div>
                  </Spot>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
