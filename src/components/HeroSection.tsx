import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { SHOP_IMAGES } from '../data/techproData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onJumpToCapacity: () => void;
}

const HERO_METRICS = [
  {
    value: '3,500 × 2,500 mm',
    label: 'Max Horizontal Boring Envelope',
    detail: 'TOS WHQ 13.8 5-Axis Rotary Table',
  },
  {
    value: '10 Tons',
    label: 'Overhead Crane Lifting Capacity',
    detail: '9,072 kg / 20,000 lbs Full Bay Coverage',
  },
  {
    value: '±0.013 mm',
    label: 'Machining & Line-Bore Repeatability',
    detail: 'Heidenhain 426 CNC Controls',
  },
  {
    value: 'Since 2006',
    label: 'Mississauga Heavy Machine Shop',
    detail: 'CWB-Certified Welding & Fabrication',
  },
];

const INDUSTRIES = [
  'Steel Mills',
  'Mining Equipment',
  'Power Generation',
  'Industrial Automation',
  'Tier 1 OEMs',
];

export function HeroSection({ onRequestQuote, onJumpToCapacity }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#0B1220] hero-ambient-light text-white border-b border-white/[0.08]"
    >
      {/* Calibrated above-the-fold vertical rhythm so hero + 4-column spec strip fit cleanly inside 1440×900 */}
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 pt-8 pb-10 lg:pt-12 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Swiss-Editorial Brand Statement */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-slate-300 mb-5">
                <span>Mississauga, Ontario</span>
                <span aria-hidden="true" className="text-[#C28229]">·</span>
                <span>Operating since 2006</span>
                <span aria-hidden="true" className="text-[#C28229]">·</span>
                <span>CWB Certified</span>
              </div>

              <h1
                className="font-display font-semibold text-white tracking-[-0.035em] leading-[1.06] mb-5 max-w-[18ch]"
                style={{ fontSize: 'clamp(2.2rem, 3.45vw, 3.35rem)', textWrap: 'balance' }}
              >
                Large-format CNC boring and heavy industrial fabrication.
              </h1>

              <p className="text-[15px] lg:text-[16px] leading-[1.65] text-slate-300 max-w-[46ch] mb-7">
                Four TOS CNC horizontal boring mills, CWB-certified structural welding, and a 10-ton
                overhead crane under one roof. Engineered for steel mills, mining, power generation,
                and industrial OEMs requiring accuracy on multi-ton components.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white btn-primary-industrial rounded-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220] focus-visible:ring-[#38BDF8]"
                >
                  <span>Request Manufacturing Quote</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onJumpToCapacity}
                  className="group inline-flex items-center gap-1.5 py-2 text-sm font-medium text-slate-200 hover:text-white border-b border-white/25 hover:border-[#38BDF8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <span>Verify part envelope</span>
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Sectors served — quiet unboxed editorial index */}
            <div className="mt-8 pt-5 border-t border-white/[0.09]">
              <p className="text-xs font-medium text-slate-400 mb-2">
                Industries served across Ontario and North America
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-slate-200 leading-relaxed">
                {INDUSTRIES.map((sector, idx) => (
                  <span key={sector} className="inline-flex items-center gap-2">
                    <span>{sector}</span>
                    {idx < INDUSTRIES.length - 1 && (
                      <span aria-hidden="true" className="text-slate-600">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Iconic Documentary Shop Photography with architectural depth */}
          <div className="lg:col-span-7 flex flex-col">
            <figure className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] bg-[#070C17] border border-white/[0.11] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <ResilientImage
                src={SHOP_IMAGES.heroBoring}
                alt="TechPro Industries TOS 5-axis CNC horizontal boring mill machining a large forged industrial turbine housing"
                fallbackLabel="TOS WHQ 13.8 CNC Horizontal Boring Bay"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              {/* Measured lower scrim for crisp specification plate */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070C17]/92 via-[#070C17]/15 to-transparent pointer-events-none"
              />
              {/* Subtle brass datum corner ticks */}
              <span aria-hidden="true" className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-[#C28229]/80" />
              <span aria-hidden="true" className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r border-[#C28229]/80" />

              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-300 mb-1">
                    Bay 01 · Horizontal Boring &amp; Rotary Indexing
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-white">
                    TOS WHQ 13.8 CNC — 125 mm spindle boring turbine casing
                  </p>
                </div>
                <div className="font-mono text-xs text-slate-200 tabular-nums-strict shrink-0 bg-[#070C17]/80 backdrop-blur-xs px-2.5 py-1 border border-white/[0.12]">
                  X 3,500 · Y 2,500 · Z 1,250 mm
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Proof Specification Strip — anchored cleanly inside 1440×900 fold */}
        <div className="mt-9 lg:mt-10 pt-7 border-t border-white/[0.09] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/[0.09]">
          {HERO_METRICS.map((metric, idx) => (
            <div key={metric.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
              <p className="font-mono text-[22px] lg:text-[25px] font-medium text-white tracking-tight tabular-nums-strict">
                {metric.value}
              </p>
              <p className="mt-1.5 text-[13.5px] font-medium text-slate-200">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
