import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, FileText, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CLIENT_TESTIMONIALS,
  type CaseStudy,
  type SectorType,
} from '../data/techproData';
import { ResilientImage } from './ResilientImage';

interface CaseStudiesSectionProps {
  onQuoteSimilar: (study: CaseStudy) => void;
}

type SectorFilter = 'all' | SectorType;

const SECTOR_TABS: { id: SectorFilter; label: string }[] = [
  { id: 'all', label: 'All Sectors' },
  { id: 'steel', label: 'Steel Mills' },
  { id: 'mining', label: 'Mining' },
  { id: 'power-generation', label: 'Power Generation' },
  { id: 'automation-oem', label: 'Automation & OEM' },
];

function CaseStudyBlueprintGraphic({ study }: { study: CaseStudy }) {
  const isHydro = study.sector === 'power-generation';
  return (
    <div className="w-full aspect-[16/10] bg-[#0B1220] blueprint-grid p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>{study.drawingCode}</span>
        <span className="tabular-nums-strict text-slate-300">{study.envelopeMm}</span>
      </div>

      {isHydro ? (
        <svg
          viewBox="0 0 380 156"
          className="w-full h-auto max-h-40"
          role="img"
          aria-label={`Orthographic drawing schematic for ${study.title}`}
        >
          <circle cx="130" cy="78" r="58" fill="#162238" stroke="#E2E8F0" strokeWidth="1.4" />
          <circle cx="130" cy="78" r="45" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="130" cy="78" r="30" fill="#0B1220" stroke="#E2E8F0" strokeWidth="1.4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 130 + Math.cos(rad) * 45;
            const cy = 78 + Math.sin(rad) * 45;
            return <circle key={deg} cx={cx} cy={cy} r="2.7" fill="#0B1220" stroke="#7DD3FC" strokeWidth="1" />;
          })}
          <line x1="58" y1="78" x2="202" y2="78" stroke="#C28229" strokeWidth="0.85" strokeDasharray="5 3" />
          <line x1="130" y1="10" x2="130" y2="146" stroke="#475569" strokeWidth="0.9" strokeDasharray="5 3" />
          <rect x="236" y="22" width="110" height="112" fill="#162238" stroke="#E2E8F0" strokeWidth="1.3" />
          <rect x="256" y="48" width="90" height="60" fill="#0B1220" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="236" y1="78" x2="356" y2="78" stroke="#C28229" strokeWidth="0.85" strokeDasharray="5 3" />
          <text x="291" y="148" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            SECTION A-A · Ø2,180 mm
          </text>
        </svg>
      ) : (
        <svg
          viewBox="0 0 380 156"
          className="w-full h-auto max-h-40"
          role="img"
          aria-label={`Orthographic drawing schematic for ${study.title}`}
        >
          <rect x="26" y="46" width="328" height="58" fill="#162238" stroke="#E2E8F0" strokeWidth="1.4" />
          {[82, 138, 190, 242, 298].map((x) => (
            <line key={x} x1={x} y1="46" x2={x} y2="104" stroke="#475569" strokeWidth="1" />
          ))}
          <rect x="34" y="52" width="312" height="10" fill="#0284C7" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.2" />
          <rect x="34" y="88" width="312" height="10" fill="#0284C7" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.2" />
          <line x1="26" y1="20" x2="26" y2="42" stroke="#64748B" strokeWidth="1" />
          <line x1="354" y1="20" x2="354" y2="42" stroke="#64748B" strokeWidth="1" />
          <line x1="26" y1="26" x2="354" y2="26" stroke="#38BDF8" strokeWidth="1.1" />
          <rect x="124" y="17" width="132" height="16" fill="#0B1220" />
          <text x="190" y="29" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            3,320 mm · 0.030 FLAT
          </text>
          <text x="190" y="136" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
            84× REAMED &amp; TAPPED DOWEL PATTERN · TOS WHN 13-A
          </text>
        </svg>
      )}

      <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
        <span>{study.machineUsed}</span>
        <span className="tabular-nums-strict">{study.weightKg.toLocaleString()} kg</span>
      </div>
    </div>
  );
}

export function CaseStudiesSection({ onQuoteSimilar }: CaseStudiesSectionProps) {
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>('all');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    sectorFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.sector === sectorFilter);

  useEffect(() => {
    if (!selectedStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStudy]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 bg-white py-20 lg:py-28 border-b border-slate-900/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header + Shared-Layout Sector Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0369A1] mb-3">
              Completed Projects Archive
            </p>
            <h2
              className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Proven tolerances across steel, mining, hydro, and automation.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by industrial sector"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F5F1] border border-slate-900/[0.08] rounded-xs self-start lg:self-auto"
          >
            {SECTOR_TABS.map((tab) => {
              const active = sectorFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSectorFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-white' : 'text-slate-700 hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-sector-pill"
                      transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                      className="absolute inset-0 bg-[#0B1220] rounded-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Open Portfolio Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-14"
          data-testid="case-study-grid"
        >
          {filteredStudies.map((study) => (
            <article key={study.id} className="group flex flex-col justify-between">
              <div>
                <div className="mb-6 overflow-hidden bg-[#070C17]">
                  {study.image ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <ResilientImage
                        src={study.image}
                        alt={study.imageAlt || study.title}
                        fallbackLabel={study.title}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <CaseStudyBlueprintGraphic study={study} />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 mb-2.5">
                  <span className="font-semibold text-[#0369A1]">{study.sectorLabel}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="font-mono text-slate-600">{study.drawingCode}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{study.leadTime}</span>
                </div>

                <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#0F172A] tracking-[-0.02em] leading-snug mb-2.5">
                  {study.title}
                </h3>

                <p className="text-sm text-slate-600 leading-[1.68] mb-5">
                  {study.summary}
                </p>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 border-t border-slate-900/[0.08] text-xs">
                  <div>
                    <dt className="text-slate-500 mb-0.5">Material</dt>
                    <dd className="font-medium text-[#0F172A]">{study.material}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-0.5">Critical Tolerance</dt>
                    <dd className="font-mono text-[#0F172A] tabular-nums-strict">{study.tolerance}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-0.5">Envelope &amp; Mass</dt>
                    <dd className="font-mono text-[#0F172A] tabular-nums-strict">
                      {study.envelopeMm} · {study.weightKg.toLocaleString()} kg
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-0.5">Primary Equipment</dt>
                    <dd className="font-medium text-[#0F172A]">{study.machineUsed}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-slate-900/[0.10] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(study)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0369A1] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect shop drawing sheet</span>
                </button>

                <button
                  type="button"
                  onClick={() => onQuoteSimilar(study)}
                  className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
                >
                  <span>Quote similar part</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Attributable Industrial Buyer Testimonials */}
        <div className="mt-16 pt-14 border-t border-slate-900/[0.10] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {CLIENT_TESTIMONIALS.map((item) => (
            <figure key={item.author} className="flex flex-col justify-between">
              <blockquote className="text-base lg:text-[17px] text-[#0F172A] leading-[1.7] mb-5">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="text-xs text-slate-600">
                <span className="font-semibold text-[#0F172A]">{item.author}</span>
                <span aria-hidden="true" className="mx-2 text-[#C28229]">·</span>
                <span>{item.role}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">/</span>
                <span>{item.organization}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Smooth Animated Shop Drawing Specification Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-sheet-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070C17]/75 backdrop-blur-xs"
            onClick={() => setSelectedStudy(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.985, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.985, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-slate-900/[0.15] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_24px_64px_-16px_rgba(7,12,23,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#0B1220] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-white/[0.08]">
                <div>
                  <p className="text-xs text-slate-300 mb-1">
                    <span className="font-mono text-[#7DD3FC]">{selectedStudy.drawingCode}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                    <span>{selectedStudy.sectorLabel}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                    <span>{selectedStudy.clientType}</span>
                  </p>
                  <h3 id="spec-sheet-title" className="font-display text-xl font-semibold text-white">
                    {selectedStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  aria-label="Close specification sheet"
                  className="w-10 h-10 inline-flex items-center justify-center text-slate-300 hover:text-white border border-white/[0.14] rounded-xs shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-slate-900/[0.09] text-xs">
                  <div>
                    <dt className="text-slate-500 mb-1">Envelope</dt>
                    <dd className="font-mono text-[#0F172A] tabular-nums-strict">{selectedStudy.envelopeMm}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-1">Finished Weight</dt>
                    <dd className="font-mono text-[#0F172A] tabular-nums-strict">
                      {selectedStudy.weightKg.toLocaleString()} kg
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-1">Tolerance</dt>
                    <dd className="font-mono text-[#0F172A] tabular-nums-strict">{selectedStudy.tolerance}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 mb-1">Turnaround</dt>
                    <dd className="font-mono text-[#0F172A]">{selectedStudy.leadTime}</dd>
                  </div>
                </dl>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-1.5">
                    Engineering Requirement
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{selectedStudy.challenge}</p>
                </div>

                <div>
                  <h4 className="font-display text-sm font-semibold text-[#0F172A] mb-2">
                    Shop Execution Sequence
                  </h4>
                  <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
                    {selectedStudy.execution.map((step) => (
                      <li key={step} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="p-4 bg-[#F6F5F1] border border-slate-900/[0.09]">
                  <h4 className="text-xs font-semibold text-[#0369A1] mb-1">
                    Inspection &amp; Delivery Outcome
                  </h4>
                  <p className="text-sm text-[#0F172A] leading-relaxed">
                    {selectedStudy.inspectionOutcome}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(null)}
                    className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0F172A] border border-slate-300 rounded-xs cursor-pointer"
                  >
                    Close Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const study = selectedStudy;
                      setSelectedStudy(null);
                      onQuoteSimilar(study);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white btn-primary-industrial rounded-xs cursor-pointer"
                  >
                    <span>Request quote for similar part</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
