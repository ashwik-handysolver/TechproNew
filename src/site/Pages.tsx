import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { BENEFITS, MACHINE_GROUPS, type Machine, PROCESS, PROCESS_LONG, SERVICE_GROUPS, VALUES, img, type Go } from './data';
import { useI18n } from './i18n';
import { useQuote } from './quote';
import { bus } from './bus';
import { MachineDrawer } from './MachineDrawer';
import { Button, CtaBand, Eyebrow, PageHero, Photo, Process, Reveal, SplitHeading, Spot, ease } from './ui';

const SERVICES_INTRO = 'At TechPro Industries Inc., we deliver full-spectrum manufacturing and fabrication solutions tailored to the unique needs of each industry we serve. From high-precision machining to complete assembly and prototyping, we provide dependable, end-to-end support across every stage of the manufacturing process.';

/* ───────────────────────── About ───────────────────────── */
const ABOUT_SERVICES = [
  { t: 'Hydraulic & Pneumatic Line Support', d: 'Pipe threading crimping hydraulic pneumatic lines. Leak-proof performance full system readiness.', k: 'svc6' },
  { t: 'CNC Machining & Components', d: 'High-precision components for heavy-duty industries. Advanced CNC machining for complex assemblies.', k: 'svc1' },
  { t: 'Custom Welding & Fabrication', d: 'Certified welding and fabrication for all projects. MIG, TIG, stick welding with precision.', k: 'svc2' },
  { t: 'Reverse Engineering & Rebuilds', d: 'Reverse engineering worn parts legacy upgrades. Reduce downtime boost equipment performance fast.', k: 'svc3' },
  { t: 'Component Machining & Overhaul Support', d: 'Manufacture repair recondition mining equipment parts. Machining oversized rugged components for mining.', k: 'svc4' },
  { t: 'Fabrication & Assembly of Heavy Structures', d: '10-ton cranes 40-foot clamping tables. Large fabrications subassemblies heavy reinforcements.', k: 'svc5' },
];

export function About({ go }: { go: Go }) {
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t('About Industry')} title={t('About Us')} text={t('Welcome to TechPro, your trusted partner in custom machining, built on quality, precision, and reliability.')} image="about1" />
      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-10">
          <div className="space-y-10">
            <Reveal><div className="flex flex-wrap gap-2">{['Craftsmanship', 'Reliability', 'Results'].map((w) => <span key={w} className="rounded-full bg-ink px-5 py-2 font-display text-sm font-bold text-white">{t(w)}</span>)}</div></Reveal>
            {[
              { h: 'Our Mission', p: 'Our mission is to deliver high-quality, reliable machining and fabrication solutions that meet the evolving needs of modern industry, with precision, efficiency, and integrity.' },
              { h: 'Our Vision', p: 'To be the go-to machining partner for organizations that demand precision, reliability, and long-term value.' },
              { h: 'What Drives Us', lead: 'At TechPro, our mission is simple:', p: 'To deliver precision-engineered solutions with uncompromising quality and unmatched customer service — helping our clients build stronger, more efficient industrial systems. We view every project as a partnership and every client relationship as an opportunity to create long-term value. Whether it’s a single prototype or a high-volume production run, we approach every job with the same level of care, commitment, and expertise.' },
            ].map((b, k) => (
              <Reveal key={b.h} delay={k * 0.08}>
                <h3 className="font-display text-3xl font-extrabold">{t(b.h)}</h3>
                {'lead' in b && <p className="mt-3 text-lg font-semibold text-navy">{t(b.lead as string)}</p>}
                <p className="mt-3 text-lg leading-relaxed text-navy/75">{t(b.p)}</p>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Reveal className="col-span-2"><Photo k="about2" alt={t('Engineer operating a CNC machine')} parallax={20} className="aspect-[16/10] rounded-3xl" /></Reveal>
            <Reveal delay={0.1}><Photo k="about4" small alt={t('Teamwork')} className="aspect-square rounded-3xl" /></Reveal>
            <Reveal delay={0.2}><Photo k="about3" small alt={t('High precision CNC milling')} className="aspect-square rounded-3xl" /></Reveal>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-teal-950 py-16 text-white sm:py-24">
        <div className="aurora -z-10"><i /><i /><i /></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow light>{t('What We Value')}</Eyebrow></Reveal>
          <SplitHeading text={t('We’ve built our business on the foundation of quality, reliability, and service.')} className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.1] sm:text-5xl" />
          <p className="mt-4 max-w-2xl text-white/60">{t('These values shape everything we do:')}</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, k) => (
              <Reveal key={v.t} delay={k * 0.08}>
                <Spot className="glass h-full rounded-3xl p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand"><span className="h-2.5 w-2.5 rotate-45 bg-brand" /></span>
                  <h4 className="mt-5 text-lg font-bold">{t(v.t)}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">– {t(v.d)}</p>
                </Spot>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow>{t('Services')}</Eyebrow></Reveal>
          <SplitHeading text={t('Providing solutions of every kind')} className="mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl" />
          <Reveal delay={0.1}><p className="mt-5 max-w-3xl text-lg text-navy/70">{t(SERVICES_INTRO)}</p></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_SERVICES.map((s, k) => (
              <Reveal key={s.t} delay={(k % 3) * 0.08}>
                <button onClick={() => go('services')} className="group block h-full w-full overflow-hidden rounded-[2rem] bg-white text-left shadow-sm transition-shadow duration-500 hover:shadow-2xl cursor-pointer">
                  <Photo k={s.k} small alt={t(s.t)} className="aspect-[16/10]" imgClass="group-hover:scale-110" />
                  <div className="p-6">
                    <h4 className="text-lg font-bold">{t(s.t)}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-navy/65">{t(s.d)}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">{t('Learn More')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand go={go} />
    </>
  );
}

/* ───────────────────────── Machines ───────────────────────── */
function SpecLine({ s }: { s: string }) {
  const { t } = useI18n();
  const i = s.indexOf(': ');
  return i > 0
    ? <li className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2 text-sm"><span className="mono text-[10.5px] uppercase text-white/45">{t(s.slice(0, i))}</span><span className="text-right text-white/90">{s.slice(i + 2)}</span></li>
    : <li className="flex items-center gap-2 border-b border-white/10 py-2 text-sm text-white/85"><span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" />{t(s)}</li>;
}

export function Machines({ go }: { go: Go }) {
  const { t } = useI18n();
  const quote = useQuote();
  const [f, setF] = useState('all');
  const [open, setOpen] = useState<{ m: Machine; cover: string } | null>(null);
  useEffect(() => {
    if (!bus.machine) return;
    const g = MACHINE_GROUPS.find((x) => x.machines.some((m) => m.name === bus.machine));
    const m = g?.machines.find((x) => x.name === bus.machine);
    bus.machine = '';
    if (g && m) setOpen({ m, cover: g.cover });
  }, []);
  const groups = MACHINE_GROUPS.filter((g) => f === 'all' || g.id === f);
  return (
    <>
      <PageHero eyebrow={t('Our Machines')} title={t('Our Machines')} text={t('Information about the advanced machinery and technology used in your operations, with visuals and specifications.')} image="shop2" />
      <section className="bg-mist pb-16 sm:pb-24">
        <div role="tablist" aria-label={t('Machine categories')} className="sticky top-[var(--sticky-top,76px)] z-30 border-b border-navy/10 bg-mist/85 backdrop-blur-xl transition-[top] duration-500">
          <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3 lg:px-10">
            {[{ id: 'all', title: 'All machines' }, ...MACHINE_GROUPS].map((g) => (
              <button key={g.id} role="tab" aria-selected={f === g.id} onClick={() => setF(g.id)} className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${f === g.id ? 'text-white' : 'text-navy/70 hover:text-navy'}`}>
                {f === g.id && <motion.span layoutId="mchip" transition={{ type: 'spring', stiffness: 400, damping: 34 }} className="absolute inset-0 rounded-full bg-navy" />}
                <span className="relative">{t(g.id === 'all' ? g.title : g.title.replace(/ Machining Centers| Vertical Milling Machines/, ''))}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-7xl space-y-20 px-6 pt-14 sm:space-y-28 lg:px-10">
          <AnimatePresence mode="popLayout">
            {groups.map((g) => (
              <motion.div key={g.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.6, ease }}>
                <div className="relative flex min-h-[200px] items-end overflow-hidden rounded-[2rem] bg-teal-950 text-white sm:min-h-[280px] sm:rounded-[2.5rem]">
                  <Photo k={g.cover} alt={t(g.title)} parallax={25} className="absolute inset-0 h-full w-full opacity-40" />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-950 via-teal-950/80 to-transparent" />
                  <div className="relative w-full p-7 sm:p-12 lg:p-14">
                    <h2 className="max-w-2xl font-display text-3xl font-extrabold leading-[1.05] sm:text-5xl">{t(g.title)}</h2>
                  </div>
                </div>
                <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {g.machines.map((m, k) => (
                    <Reveal key={m.name} delay={(k % 3) * 0.07}>
                      <Spot className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-teal-950 text-white">
                        <button onClick={() => setOpen({ m, cover: g.cover })} aria-label={`${t('View details')}: ${t(m.name)}`} className="block w-full text-left cursor-pointer">
                          {m.img && (
                            <div className="relative aspect-[4/3] overflow-hidden"><div className="aurora"><i /><i /><i /></div><img src={img(m.img, true)} alt={t(m.name)} loading="lazy" decoding="async" className="relative h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-110" /></div>
                          )}
                        </button>
                        <div className="flex flex-1 flex-col p-7">
                          <h3 className="text-lg font-bold leading-snug"><button onClick={() => setOpen({ m, cover: g.cover })} className="text-left transition-colors hover:text-brand cursor-pointer">{t(m.name)}</button></h3>
                          <ul className="mt-4">{m.specs.map((s) => <SpecLine key={s} s={s} />)}</ul>
                          <div className="mt-6 flex flex-wrap gap-2">
                            <button onClick={() => (quote.has(m.name) ? quote.remove(m.name) : quote.add(m.name))} aria-pressed={quote.has(m.name)} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${quote.has(m.name) ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300' : 'border-white/25 hover:bg-white/10'}`}>{quote.has(m.name) ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{quote.has(m.name) ? t('Added to quote') : t('Add to quote')}</button>
                            <button onClick={() => go('contact', m.name)} className="btn-sweep relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><span className="relative">{t('Get Details')}</span> <ArrowUpRight className="relative h-4 w-4" /></button>
                          </div>
                        </div>
                      </Spot>
                    </Reveal>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {(f === 'all' || f === 'boring') && (
        <section className="bg-mist pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal><Eyebrow>{t('Compare')}</Eyebrow></Reveal>
            <SplitHeading text={t('Compare our horizontal boring mills')} className="mb-8 mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl" />
            <Reveal>
              <div className="overflow-x-auto rounded-[2rem] bg-white shadow-sm ring-1 ring-navy/10">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <caption className="sr-only">{t('Compare our horizontal boring mills')}</caption>
                  <thead>
                    <tr className="bg-ink text-white">
                      {['Machine', 'Travel', 'Control', 'Spindle Diameter', ''].map((h, k) => <th key={k} scope="col" className="mono px-5 py-4 text-[11px] font-semibold uppercase">{h && t(h)}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {MACHINE_GROUPS[0].machines.map((m) => {
                      const v = (label: string) => m.specs.find((x) => x.startsWith(label + ':'))?.slice(label.length + 2) ?? '—';
                      return (
                        <tr key={m.name} className="border-t border-navy/10 transition-colors hover:bg-navy/[0.04]">
                          <th scope="row" className="px-5 py-4 font-semibold">{t(m.name)}</th>
                          <td className="whitespace-nowrap px-5 py-4 text-navy/75">{v('Travel')}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-navy/75">{v('Control')}</td>
                          <td className="whitespace-nowrap px-5 py-4 text-navy/75">{v('Spindle Diameter')}</td>
                          <td className="px-5 py-4 text-right"><button onClick={() => go('contact', m.name)} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline cursor-pointer">{t('Get Details')} <ArrowUpRight className="h-4 w-4" /></button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="relative isolate overflow-hidden bg-teal-950 py-16 text-white sm:py-24">
        <div className="aurora -z-10"><i /><i /><i /></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow light>{t('Our Benefit')}</Eyebrow></Reveal>
          <SplitHeading text={t('Additional Capabilities Across All Sectors')} className="mb-10 mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl" />
          <div className="mb-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, k) => <Reveal key={b} delay={k * 0.05}><div className="glass flex h-full items-center gap-3 rounded-2xl px-5 py-4 text-sm"><span className="h-2 w-2 shrink-0 rotate-45 bg-brand" />{t(b)}</div></Reveal>)}
          </div>
          <Reveal><Eyebrow light>{t('Work Process')}</Eyebrow></Reveal>
          <SplitHeading text={t('Project implementation process')} className="mb-12 mt-5 text-3xl font-extrabold sm:text-5xl" />
          <Process steps={PROCESS} />
          <div className="mt-14 text-center"><p className="font-display text-2xl font-bold">{t('Have any Question?')}</p><p className="mt-2 text-white/60">{t("We're here to help. Fill out the form, and our team will get back to you soon.")}</p><div className="mt-6"><Button onClick={() => go('contact')}>{t('Contact Us')}</Button></div></div>
        </div>
      </section>
      <AnimatePresence>{open && <MachineDrawer m={open.m} cover={open.cover} onClose={() => setOpen(null)} go={go} />}</AnimatePresence>
    </>
  );
}

/* ───────────────────────── Services ───────────────────────── */
export function Services({ go }: { go: Go }) {
  const { t } = useI18n();
  return (
    <>
      <PageHero eyebrow={t('Services')} title={t('Our Services')} text={t(SERVICES_INTRO)} image="sliderBanner" />
      <section className="bg-mist">
        <div className="mx-auto max-w-7xl space-y-20 px-6 py-16 sm:space-y-28 sm:py-24 lg:px-10">
          {SERVICE_GROUPS.map((g, gi) => (
            <div key={g.id}>
              <div className="flex items-end justify-between gap-6 border-b border-navy/15 pb-6">
                <div>
                  <SplitHeading text={t(g.title)} className="text-3xl font-extrabold leading-[1.05] sm:text-5xl" />
                </div>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it, k) => (
                  <Reveal key={it.t} delay={k * 0.1}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                      <div className="relative overflow-hidden">
                        <Photo k={it.img} alt={t(it.t)} parallax={0} className="aspect-[4/3]" imgClass="group-hover:scale-110" />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="text-xl font-bold leading-snug">{t(it.t)}</h3>
                        <p className="mt-3 text-[15px] leading-relaxed text-navy/70">{t(it.d)}</p>
                        <button onClick={() => go('contact')} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand cursor-pointer">{t('Learn More')} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-teal-950 py-16 text-white sm:py-24">
        <div className="aurora -z-10"><i /><i /><i /></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><Eyebrow light>{t('Our Benefit')}</Eyebrow></Reveal>
          <SplitHeading text={t('Additional Capabilities Across All Sectors')} className="mb-10 mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl" />
          <div className="mb-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, k) => <Reveal key={b} delay={k * 0.05}><div className="glass flex h-full items-center gap-3 rounded-2xl px-5 py-4 text-sm"><span className="h-2 w-2 shrink-0 rotate-45 bg-brand" />{t(b)}</div></Reveal>)}
          </div>
          <Reveal><Eyebrow light>{t('Work Process')}</Eyebrow></Reveal>
          <SplitHeading text={t('Project implementation process')} className="mb-12 mt-5 text-3xl font-extrabold sm:text-5xl" />
          <Process steps={PROCESS} long={PROCESS_LONG} />
        </div>
      </section>
      <CtaBand go={go} question />
    </>
  );
}
