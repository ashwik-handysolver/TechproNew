import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES, SHOP_IMAGES, type MachineCategory } from '../data/techproData';
import { ResilientImage } from './ResilientImage';

interface CapabilitiesSectionProps {
  onSelectCategory: (category: MachineCategory) => void;
}

function HorizontalBoringOrthographicPlate() {
  return (
    <div className="w-full h-full min-h-[300px] lg:min-h-[360px] bg-[#0B1220] blueprint-grid border border-slate-800 p-6 sm:p-7 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
        <span>ORTHOGRAPHIC ENVELOPE · TOS WHQ 13.8 (5-AXIS)</span>
        <span className="text-[#E2E8F0] tabular-nums-strict">Ø125 mm SPINDLE · HEIDENHAIN 426</span>
      </div>

      <svg
        viewBox="0 0 560 220"
        className="w-full h-auto my-3"
        role="img"
        aria-label="Engineering orthographic projection of TechPro TOS WHQ 13.8 5-axis horizontal boring mill showing 3500 mm X travel, 2500 mm Y travel, 1250 mm Z travel, and 360 degree rotary indexing table"
      >
        {/* Rotary Table Plan Datum */}
        <ellipse
          cx="340"
          cy="168"
          rx="124"
          ry="24"
          fill="#111B2E"
          stroke="#64748B"
          strokeWidth="1.25"
        />
        <ellipse
          cx="340"
          cy="168"
          rx="96"
          ry="16"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />
        {/* Heavy Machined Housing Block on Rotary Table */}
        <rect
          x="252"
          y="64"
          width="176"
          height="104"
          fill="#162238"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />
        {/* Precision Concentric Bore */}
        <circle cx="340" cy="116" r="34" fill="#0B1220" stroke="#38BDF8" strokeWidth="1.6" />
        <circle cx="340" cy="116" r="24" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
        {/* Boring Head Column & Horizontal Spindle Quill */}
        <rect x="46" y="42" width="70" height="148" fill="#111B2E" stroke="#94A3B8" strokeWidth="1.3" />
        <rect x="116" y="98" width="46" height="36" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.3" />
        <rect x="162" y="109" width="122" height="14" fill="#0284C7" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.3" />
        {/* Spindle Centerline */}
        <line x1="34" y1="116" x2="466" y2="116" stroke="#C28229" strokeWidth="0.9" strokeDasharray="7 4" />
        <line x1="340" y1="42" x2="340" y2="196" stroke="#475569" strokeWidth="0.9" strokeDasharray="5 4" />

        {/* X-Axis Dimension Line */}
        <line x1="252" y1="22" x2="252" y2="58" stroke="#475569" strokeWidth="1" />
        <line x1="428" y1="22" x2="428" y2="58" stroke="#475569" strokeWidth="1" />
        <line x1="252" y1="28" x2="428" y2="28" stroke="#38BDF8" strokeWidth="1.2" />
        <rect x="285" y="19" width="110" height="16" fill="#0B1220" />
        <text x="340" y="31" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          X TRAVEL 3,500 mm
        </text>

        {/* Y-Axis Dimension Line */}
        <line x1="440" y1="64" x2="496" y2="64" stroke="#475569" strokeWidth="1" />
        <line x1="440" y1="168" x2="496" y2="168" stroke="#475569" strokeWidth="1" />
        <line x1="488" y1="64" x2="488" y2="168" stroke="#38BDF8" strokeWidth="1.2" />
        <text
          x="505"
          y="116"
          textAnchor="middle"
          fill="#BAE6FD"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          transform="rotate(90 505 116)"
        >
          Y 2,500 mm
        </text>

        {/* Spindle & B-Axis Annotations */}
        <text x="81" y="206" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          COLUMN / QUILL W+Z
        </text>
        <text x="340" y="206" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          B-AXIS 360° ROTARY INDEXING · 4-FACE SINGLE SETUP
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800 font-mono text-[11px] text-slate-400 tabular-nums-strict">
        <span>4 TOS BORING BAYS · WHQ 13.8 / WHN 13.8 / WHN 13-A / WHN-10</span>
        <span className="text-[#C28229]">REPEATABILITY ±0.013 mm</span>
      </div>
    </div>
  );
}

function TurningMillingDraftingGraphic() {
  return (
    <div className="w-full bg-[#0B1220] blueprint-grid border border-slate-800 p-5 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
        <span>LATHE &amp; BRIDGE ENVELOPE</span>
        <span className="tabular-nums-strict text-slate-300">TOL ±0.008–0.020 mm</span>
      </div>
      <svg
        viewBox="0 0 420 124"
        className="w-full h-32"
        role="img"
        aria-label="Technical drafting schematic showing 1000 mm lathe swing and 3000 mm center distance"
      >
        <line x1="20" y1="64" x2="400" y2="64" stroke="#C28229" strokeWidth="0.85" strokeDasharray="6 4" />
        <path
          d="M 54 42 L 112 42 L 112 28 L 240 28 L 240 38 L 320 38 L 320 48 L 366 48 L 366 80 L 320 80 L 320 90 L 240 90 L 240 100 L 112 100 L 112 86 L 54 86 Z"
          fill="#162238"
          stroke="#E2E8F0"
          strokeWidth="1.4"
        />
        <line x1="54" y1="54" x2="240" y2="54" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="54" y1="74" x2="240" y2="74" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="54" y1="12" x2="54" y2="38" stroke="#64748B" strokeWidth="1" />
        <line x1="366" y1="12" x2="366" y2="44" stroke="#64748B" strokeWidth="1" />
        <line x1="54" y1="16" x2="366" y2="16" stroke="#38BDF8" strokeWidth="1.15" />
        <rect x="152" y="7" width="116" height="16" fill="#0B1220" />
        <text x="210" y="19" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          3,000 mm CENTERS
        </text>
        <text x="210" y="116" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          TOS SUI-100 (Ø1,000 mm SWING) · SMART BRIDGE MILL (2,200 mm X)
        </text>
      </svg>
    </div>
  );
}

export function CapabilitiesSection({ onSelectCategory }: CapabilitiesSectionProps) {
  const [boring, welding, millingTurning, assembly] = CAPABILITIES;

  return (
    <section
      id="capabilities"
      className="scroll-mt-16 bg-[#F6F5F1] py-20 lg:py-28 border-b border-slate-900/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#0369A1] mb-3">
              Manufacturing Capabilities
            </p>
            <h2
              className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              From raw plate and forgings to finish-bored industrial assemblies.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] text-slate-600 leading-[1.68] max-w-md lg:justify-self-end">
            Keeping structural fabrication, stress-relieved preparation, and heavy CNC boring in one
            Mississauga facility removes subcontract handoffs and protects critical datum tolerances.
          </p>
        </div>

        {/* 01. Marquee Editorial Spread — Large-Format Horizontal Boring */}
        <article className="pt-10 pb-14 lg:pt-12 lg:pb-16 border-t border-slate-900/[0.10] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#9A6318] mb-3">
                <span className="font-mono tabular-nums-strict mr-1.5">{boring.index}</span>{' '}
                Primary Discipline
              </p>
              <h3 className="font-display text-2xl lg:text-[28px] font-semibold text-[#0F172A] tracking-[-0.025em] leading-tight mb-4">
                {boring.title}
              </h3>
              <p className="text-[15.5px] font-medium text-slate-800 leading-relaxed mb-3">
                {boring.summary}
              </p>
              <p className="text-sm text-slate-600 leading-[1.68] mb-8">
                {boring.detail}
              </p>
            </div>

            <div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-5 border-t border-b border-slate-900/[0.09] mb-6">
                <div>
                  <dt className="text-xs text-slate-500 mb-0.5">Maximum Travel</dt>
                  <dd className="font-mono text-xs font-medium text-[#0F172A] tabular-nums-strict">
                    3,500 × 2,500 × 1,250 mm
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 mb-0.5">Spindle &amp; Control</dt>
                  <dd className="font-mono text-xs font-medium text-[#0F172A]">
                    Ø125 mm · Heidenhain 426
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 mb-0.5">Boring Fleet</dt>
                  <dd className="text-xs font-medium text-[#0F172A]">
                    4 TOS CNC Horizontal Mills
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 mb-0.5">Repeatability</dt>
                  <dd className="font-mono text-xs font-medium text-[#0F172A] tabular-nums-strict">
                    ±0.013 mm True Position
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onSelectCategory(boring.filterCategory)}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0369A1] hover:text-[#0F172A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
              >
                <span>View horizontal boring machines</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <HorizontalBoringOrthographicPlate />
          </div>
        </article>

        {/* 02. Asymmetric Editorial Split — CWB-Certified Welding */}
        <article className="py-14 lg:py-16 border-t border-slate-900/[0.10] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <figure className="relative h-64 sm:h-80 lg:h-[360px] w-full bg-[#070C17] overflow-hidden">
              <ResilientImage
                src={SHOP_IMAGES.cwbWelding}
                alt={welding.imageAlt || welding.title}
                fallbackLabel={welding.title}
                className="w-full h-full object-cover object-center"
              />
              <figcaption className="absolute bottom-3 left-3 bg-[#070C17]/85 backdrop-blur-xs text-slate-200 font-mono text-[11px] px-3 py-1.5 border border-white/[0.12]">
                CSA W47.1 · MIG / TIG / Stick · Mild, Stainless &amp; Aluminum
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between">
            <p className="text-xs font-medium text-[#9A6318] mb-3">
              <span className="font-mono tabular-nums-strict mr-1.5">{welding.index}</span>{' '}
              Structural Fabrication
            </p>
            <h3 className="font-display text-2xl lg:text-[28px] font-semibold text-[#0F172A] tracking-[-0.025em] leading-tight mb-4">
              {welding.title}
            </h3>
            <p className="text-[15.5px] font-medium text-slate-800 leading-relaxed mb-3">
              {welding.summary}
            </p>
            <p className="text-sm text-slate-600 leading-[1.68] mb-6">
              {welding.detail}
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-slate-600 py-4 border-t border-b border-slate-900/[0.09] mb-6">
              {welding.specs.map((spec, i) => (
                <span key={spec} className="inline-flex items-center gap-2.5">
                  <span>{spec}</span>
                  {i < welding.specs.length - 1 && (
                    <span aria-hidden="true" className="text-slate-400">·</span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory(welding.filterCategory)}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0369A1] hover:text-[#0F172A] transition-colors whitespace-nowrap self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
            >
              <span>View welding &amp; crane bay specs</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </article>

        {/* 03 & 04. Open Swiss Two-Column Ruled Section */}
        <div className="pt-14 border-t border-slate-900/[0.10] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">
          {/* 03. Milling & Heavy Turning */}
          <article className="lg:col-span-6 lg:pr-12 lg:border-r lg:border-slate-900/[0.09] flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#9A6318] mb-2.5">
                <span className="font-mono tabular-nums-strict mr-1.5">{millingTurning.index}</span>{' '}
                Turning &amp; Vertical Milling
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F172A] tracking-[-0.02em] mb-3">
                {millingTurning.title}
              </h3>
              <p className="text-[15px] font-medium text-slate-800 leading-relaxed mb-2.5">
                {millingTurning.summary}
              </p>
              <p className="text-sm text-slate-600 leading-[1.68] mb-6">
                {millingTurning.detail}
              </p>
              <div className="mb-6">
                <TurningMillingDraftingGraphic />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900/[0.09] flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate-600">
                TOS SUI-100 · SMART Bridge · Haas VMCs
              </span>
              <button
                type="button"
                onClick={() => onSelectCategory(millingTurning.filterCategory)}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0369A1] hover:text-[#0F172A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
              >
                <span>View milling &amp; lathe bays</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>

          {/* 04. Heavy Component Handling & Mechanical Assembly */}
          <article className="lg:col-span-6 lg:pl-12 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#9A6318] mb-2.5">
                <span className="font-mono tabular-nums-strict mr-1.5">{assembly.index}</span>{' '}
                Rigging &amp; Sub-Assembly
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F172A] tracking-[-0.02em] mb-3">
                {assembly.title}
              </h3>
              <p className="text-[15px] font-medium text-slate-800 leading-relaxed mb-2.5">
                {assembly.summary}
              </p>
              <p className="text-sm text-slate-600 leading-[1.68] mb-6">
                {assembly.detail}
              </p>

              <dl className="divide-y divide-slate-900/[0.08] border-t border-b border-slate-900/[0.09] mb-6 text-sm">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">Overhead Bridge Crane</dt>
                  <dd className="font-mono text-xs font-medium text-[#0F172A] tabular-nums-strict">
                    10 Tons (9,072 kg / 20,000 lbs)
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">Mechanical Fit-Up</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">
                    Press-fit bearings, bronze liners, couplings
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">Equipment Rebuilds</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">
                    Steel mill chocks, gearboxes, hydraulic assemblies
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-slate-600">Shipping Access</dt>
                  <dd className="text-xs font-medium text-[#0F172A] text-right">
                    Direct crane-to-flatbed bay loading
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-slate-900/[0.09] flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate-600">
                Single-source fabrication to final shipment
              </span>
              <button
                type="button"
                onClick={() => onSelectCategory(assembly.filterCategory)}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#0369A1] hover:text-[#0F172A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
              >
                <span>View handling &amp; bay specs</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
