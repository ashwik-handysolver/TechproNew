import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, AlertTriangle, AlertCircle, RotateCcw } from 'lucide-react';
import {
  CRANE_LIMIT_KG,
  PROCESS_OPTIONS,
  type ProcessType,
} from '../data/techproData';
import {
  evaluatePartCapacity,
  formatDimension,
  formatWeight,
  inchesToMm,
  kgToLbs,
  lbsToKg,
  mmToInches,
  type UnitSystem,
} from '../utils/capacity';

export interface CapacityTransferPayload {
  summary: string;
  process: ProcessType;
  recommendedMachine: string;
}

interface CapacityCheckerSectionProps {
  unit: UnitSystem;
  onUnitChange: (unit: UnitSystem) => void;
  onAttachToRfq: (payload: CapacityTransferPayload) => void;
}

interface PresetSpec {
  label: string;
  process: ProcessType;
  xMm: number;
  yMm: number;
  zMm: number;
  weightKg: number;
}

const DEFAULT_PART = {
  process: 'horizontal-boring' as ProcessType,
  xMm: 2400,
  yMm: 1800,
  zMm: 900,
  weightKg: 4500,
};

const PRESETS: PresetSpec[] = [
  {
    label: 'Rolling Mill Chock',
    process: 'horizontal-boring',
    xMm: 1620,
    yMm: 1380,
    zMm: 740,
    weightKg: 3850,
  },
  {
    label: 'Mining Gearbox Housing',
    process: 'horizontal-boring',
    xMm: 2840,
    yMm: 1920,
    zMm: 1140,
    weightKg: 6420,
  },
  {
    label: 'Gantry Weldment Base',
    process: 'cwb-welding',
    xMm: 3320,
    yMm: 1640,
    zMm: 680,
    weightKg: 2940,
  },
  {
    label: 'Oversized Frame (Multi-Setup)',
    process: 'horizontal-boring',
    xMm: 3850,
    yMm: 2100,
    zMm: 1050,
    weightKg: 7900,
  },
];

export function CapacityCheckerSection({
  unit,
  onUnitChange,
  onAttachToRfq,
}: CapacityCheckerSectionProps) {
  const [process, setProcess] = useState<ProcessType>(DEFAULT_PART.process);
  const [lengthVal, setLengthVal] = useState<string>(String(DEFAULT_PART.xMm));
  const [heightVal, setHeightVal] = useState<string>(String(DEFAULT_PART.yMm));
  const [depthVal, setDepthVal] = useState<string>(String(DEFAULT_PART.zMm));
  const [weightVal, setWeightVal] = useState<string>(String(DEFAULT_PART.weightKg));
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const prevUnitRef = useRef<UnitSystem>(unit);

  // Convert input values seamlessly whenever shared unit changes (from here or Equipment section)
  useEffect(() => {
    if (prevUnitRef.current === unit) return;
    prevUnitRef.current = unit;

    const x = Number(lengthVal);
    const y = Number(heightVal);
    const z = Number(depthVal);
    const w = Number(weightVal);

    if (unit === 'imperial') {
      if (Number.isFinite(x) && x > 0) setLengthVal(String(mmToInches(x)));
      if (Number.isFinite(y) && y > 0) setHeightVal(String(mmToInches(y)));
      if (Number.isFinite(z) && z > 0) setDepthVal(String(mmToInches(z)));
      if (Number.isFinite(w) && w > 0) setWeightVal(String(kgToLbs(w)));
    } else {
      if (Number.isFinite(x) && x > 0) setLengthVal(String(inchesToMm(x)));
      if (Number.isFinite(y) && y > 0) setHeightVal(String(inchesToMm(y)));
      if (Number.isFinite(z) && z > 0) setDepthVal(String(inchesToMm(z)));
      if (Number.isFinite(w) && w > 0) setWeightVal(String(lbsToKg(w)));
    }
  }, [unit, lengthVal, heightVal, depthVal, weightVal]);

  const applyPreset = (preset: PresetSpec) => {
    setActivePreset(preset.label);
    setProcess(preset.process);
    if (unit === 'imperial') {
      setLengthVal(String(mmToInches(preset.xMm)));
      setHeightVal(String(mmToInches(preset.yMm)));
      setDepthVal(String(mmToInches(preset.zMm)));
      setWeightVal(String(kgToLbs(preset.weightKg)));
    } else {
      setLengthVal(String(preset.xMm));
      setHeightVal(String(preset.yMm));
      setDepthVal(String(preset.zMm));
      setWeightVal(String(preset.weightKg));
    }
  };

  const handleReset = () => {
    setActivePreset(null);
    setProcess(DEFAULT_PART.process);
    if (unit === 'imperial') {
      setLengthVal(String(mmToInches(DEFAULT_PART.xMm)));
      setHeightVal(String(mmToInches(DEFAULT_PART.yMm)));
      setDepthVal(String(mmToInches(DEFAULT_PART.zMm)));
      setWeightVal(String(kgToLbs(DEFAULT_PART.weightKg)));
    } else {
      setLengthVal(String(DEFAULT_PART.xMm));
      setHeightVal(String(DEFAULT_PART.yMm));
      setDepthVal(String(DEFAULT_PART.zMm));
      setWeightVal(String(DEFAULT_PART.weightKg));
    }
  };

  const evaluation = useMemo(
    () =>
      evaluatePartCapacity({
        length: Number(lengthVal),
        height: Number(heightVal),
        depth: Number(depthVal),
        weight: Number(weightVal),
        unit,
        process,
      }),
    [lengthVal, heightVal, depthVal, weightVal, unit, process]
  );

  // Blueprint SVG scaling inside 326×194 machine envelope frame
  const refX = evaluation.referenceEnvelope.maxXmm;
  const refY = evaluation.referenceEnvelope.maxYmm;
  const frameX = 88;
  const frameY = 46;
  const frameW = 326;
  const frameH = 194;

  const rawRatioX = evaluation.normalized.xMm > 0 ? evaluation.normalized.xMm / refX : 0;
  const rawRatioY = evaluation.normalized.yMm > 0 ? evaluation.normalized.yMm / refY : 0;
  const clampedRatioX = Math.min(rawRatioX, 1.07);
  const clampedRatioY = Math.min(rawRatioY, 1.07);

  const partW = Math.max(14, clampedRatioX * frameW);
  const partH = Math.max(14, clampedRatioY * frameH);
  const clampedPartW = Math.min(partW, frameW + 18);
  const clampedPartH = Math.min(partH, frameH + 12);
  const partX = frameX + (frameW - Math.min(partW, frameW)) / 2;
  const partY = frameY + frameH - Math.min(partH, frameH);

  const tier = evaluation.qualificationTier;
  const strokeAccent =
    tier === 'verified'
      ? '#38BDF8'
      : tier === 'conditional'
        ? '#F59E0B'
        : tier === 'exceeds'
          ? '#F87171'
          : '#94A3B8';
  const fillAccent =
    tier === 'verified'
      ? 'rgba(2, 132, 199, 0.22)'
      : tier === 'conditional'
        ? 'rgba(217, 119, 6, 0.20)'
        : tier === 'exceeds'
          ? 'rgba(220, 38, 38, 0.22)'
          : 'rgba(148, 163, 184, 0.14)';

  const handleTransfer = () => {
    const dimLabel = `${formatDimension(evaluation.normalized.xMm, unit)} × ${formatDimension(
      evaluation.normalized.yMm,
      unit
    )} × ${formatDimension(evaluation.normalized.zMm, unit)}`;
    const weightLabel = formatWeight(evaluation.normalized.weightKg, unit);
    const machineLabel = evaluation.primaryMachine
      ? evaluation.primaryMachine.model
      : 'Engineering Multi-Setup Review Required';
    onAttachToRfq({
      summary: `${dimLabel} · ${weightLabel} (${evaluation.craneLoadPct}% crane load) — ${machineLabel}`,
      process,
      recommendedMachine: machineLabel,
    });
  };

  const dimUnitLabel = unit === 'metric' ? 'mm' : 'in';
  const weightUnitLabel = unit === 'metric' ? 'kg' : 'lbs';

  const statusMeta =
    tier === 'verified'
      ? {
          label: 'Verified Fit',
          container: 'bg-sky-950/55 border-sky-700/60 text-sky-100',
          icon: <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />,
          labelColor: 'text-[#7DD3FC]',
        }
      : tier === 'conditional'
        ? {
            label: 'Conditional Fit · Engineering Confirmation',
            container: 'bg-amber-950/45 border-amber-600/65 text-amber-100',
            icon: <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />,
            labelColor: 'text-amber-300',
          }
        : tier === 'exceeds'
          ? {
              label: 'Does Not Fit · Exceeds Standard Bay Capacity',
              container: 'bg-red-950/50 border-red-700/65 text-red-100',
              icon: <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />,
              labelColor: 'text-red-300',
            }
          : {
              label: 'Enter Workpiece Dimensions',
              container: 'bg-slate-900 border-slate-700 text-slate-200',
              icon: <AlertCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />,
              labelColor: 'text-slate-300',
            };

  return (
    <section
      id="capacity"
      className="scroll-mt-16 bg-white py-20 lg:py-28 border-b border-slate-900/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Header + Animated Unit Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0369A1] mb-3">
              Interactive Capacity Verification
            </p>
            <h2
              className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Verify if your part fits our machine travel and crane bay.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Measurement unit system"
            className="inline-flex items-center p-1 bg-[#F6F5F1] border border-slate-900/[0.09] rounded-xs self-start lg:self-auto"
          >
            {(
              [
                { id: 'metric', label: 'Metric (mm / kg)' },
                { id: 'imperial', label: 'Imperial (in / lbs)' },
              ] as const
            ).map((opt) => {
              const active = unit === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUnitChange(opt.id)}
                  aria-pressed={active}
                  className={`relative px-4 py-2 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="capacity-unit-pill"
                      transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                      className="absolute inset-0 bg-[#0B1220] rounded-xs"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Elevated Engineering Instrument Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-900/[0.11] bg-white surface-instrument-light">
          {/* Left 5 cols: Structured Engineering Inputs */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-9 bg-[#F6F5F1] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-900/[0.09]">
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-slate-900/[0.09]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-1">
                    Workpiece Envelope Parameters
                  </h3>
                  <p className="text-xs text-slate-600">
                    Enter bounding dimensions and mass, or test a sample component.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F172A] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs py-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Sample Workpiece Presets */}
              <div className="mb-6">
                <p className="text-xs font-medium text-slate-700 mb-2">Sample industrial parts</p>
                <div className="flex flex-wrap gap-2">
                  {PRESETS.map((preset) => {
                    const isSelected = activePreset === preset.label;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => applyPreset(preset)}
                        className={`px-3 py-1.5 text-xs font-medium border rounded-xs transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0B1220] text-white border-[#0B1220]'
                            : 'bg-white text-slate-700 border-slate-900/[0.14] hover:border-[#0284C7] hover:text-[#0369A1]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="cap-process"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Primary Manufacturing Process
                  </label>
                  <select
                    id="cap-process"
                    value={process}
                    onChange={(e) => {
                      setActivePreset(null);
                      setProcess(e.target.value as ProcessType);
                    }}
                    className="w-full h-11 px-3.5 bg-white border border-slate-900/[0.15] rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  >
                    {PROCESS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label
                      htmlFor="cap-x"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Length X ({dimUnitLabel})
                    </label>
                    <input
                      id="cap-x"
                      type="number"
                      min="1"
                      step="any"
                      value={lengthVal}
                      onChange={(e) => {
                        setActivePreset(null);
                        setLengthVal(e.target.value);
                      }}
                      className="w-full h-11 px-3 bg-white border border-slate-900/[0.15] rounded-xs font-mono text-sm text-[#0F172A] tabular-nums-strict focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cap-y"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Height Y ({dimUnitLabel})
                    </label>
                    <input
                      id="cap-y"
                      type="number"
                      min="1"
                      step="any"
                      value={heightVal}
                      onChange={(e) => {
                        setActivePreset(null);
                        setHeightVal(e.target.value);
                      }}
                      className="w-full h-11 px-3 bg-white border border-slate-900/[0.15] rounded-xs font-mono text-sm text-[#0F172A] tabular-nums-strict focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cap-z"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Depth Z ({dimUnitLabel})
                    </label>
                    <input
                      id="cap-z"
                      type="number"
                      min="1"
                      step="any"
                      value={depthVal}
                      onChange={(e) => {
                        setActivePreset(null);
                        setDepthVal(e.target.value);
                      }}
                      className="w-full h-11 px-3 bg-white border border-slate-900/[0.15] rounded-xs font-mono text-sm text-[#0F172A] tabular-nums-strict focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="cap-weight" className="text-xs font-medium text-slate-700">
                      Estimated Part Mass ({weightUnitLabel})
                    </label>
                    <span className="font-mono text-xs text-slate-500 tabular-nums-strict">
                      10-ton max: {formatWeight(CRANE_LIMIT_KG, unit)}
                    </span>
                  </div>
                  <input
                    id="cap-weight"
                    type="number"
                    min="1"
                    step="any"
                    value={weightVal}
                    onChange={(e) => {
                      setActivePreset(null);
                      setWeightVal(e.target.value);
                    }}
                    className="w-full h-11 px-3.5 bg-white border border-slate-900/[0.15] rounded-xs font-mono text-sm text-[#0F172A] tabular-nums-strict focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                  />
                </div>
              </div>
            </div>

            {/* Crane Load Gauge + Transfer CTA */}
            <div className="mt-8 pt-6 border-t border-slate-900/[0.09] space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-medium text-slate-700">Overhead Bridge Crane Load</span>
                  <span
                    className={`font-mono font-medium tabular-nums-strict ${
                      evaluation.craneExceeded
                        ? 'text-red-700'
                        : evaluation.craneLoadPct >= 85
                          ? 'text-amber-700'
                          : 'text-[#0F172A]'
                    }`}
                  >
                    {evaluation.craneLoadPct}% · {formatWeight(evaluation.normalized.weightKg, unit)}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-900/[0.09] overflow-hidden">
                  <div
                    className={`h-full transition-transform duration-200 origin-left ${
                      evaluation.craneExceeded
                        ? 'bg-red-600'
                        : evaluation.craneLoadPct >= 85
                          ? 'bg-amber-600'
                          : 'bg-[#0284C7]'
                    }`}
                    style={{
                      transform: `scaleX(${Math.min(Math.max(evaluation.craneLoadPct / 100, 0), 1)})`,
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleTransfer}
                disabled={evaluation.status === 'invalid'}
                className="group w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-white bg-[#0B1220] hover:bg-[#162238] disabled:bg-slate-400 active:translate-y-px transition-all rounded-xs whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
              >
                <span>Attach specs to RFQ</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Right 7 cols: Deep-Ink Engineering Elevation Viewport & Qualification Breakdown */}
          <div className="lg:col-span-7 bg-[#0B1220] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
            <div>
              {/* 3-Tier Qualification Status Banner (Clean Title Case + Explicit Icon) */}
              <div
                data-testid="capacity-status"
                className={`p-4 sm:p-5 border mb-6 flex items-start gap-3.5 transition-colors duration-200 ${statusMeta.container}`}
              >
                {statusMeta.icon}
                <div className="min-w-0">
                  <p className={`text-[13px] font-semibold mb-1 ${statusMeta.labelColor}`}>
                    {statusMeta.label}
                  </p>
                  <p className="text-sm text-white leading-relaxed">
                    {evaluation.summaryMessage}
                  </p>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {evaluation.engineeringNote}
                  </p>
                </div>
              </div>

              {/* Precision Orthographic Blueprint Viewport */}
              <div className="border border-white/[0.09] bg-[#070C17] blueprint-grid p-4 sm:p-5 mb-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400 mb-2">
                  <span>Elevation Projection · X × Y Envelope</span>
                  <span className="tabular-nums-strict text-slate-300">
                    Bay limit: {formatDimension(refX, unit)} × {formatDimension(refY, unit)}
                  </span>
                </div>

                <svg
                  viewBox="0 0 470 282"
                  className="w-full h-auto max-h-[268px]"
                  role="img"
                  aria-label={`Scaled machine envelope projection comparing entered workpiece ${formatDimension(
                    evaluation.normalized.xMm,
                    unit
                  )} by ${formatDimension(evaluation.normalized.yMm, unit)} against maximum machine travel ${formatDimension(
                    refX,
                    unit
                  )} by ${formatDimension(refY, unit)}`}
                >
                  <defs>
                    <marker id="dim-arrow" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1 L 8 4 L 0 7 z" fill="#94A3B8" />
                    </marker>
                  </defs>

                  {/* Outer Machine Travel Boundary */}
                  <rect
                    x={frameX}
                    y={frameY}
                    width={frameW}
                    height={frameH}
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.2"
                    strokeDasharray="6 4"
                  />

                  {/* Rotary Table Datum Line + Datum Triangle */}
                  <line
                    x1={frameX - 14}
                    y1={frameY + frameH}
                    x2={frameX + frameW + 14}
                    y2={frameY + frameH}
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${frameX + frameW + 8},${frameY + frameH} ${frameX + frameW + 13},${frameY + frameH + 9} ${frameX + frameW + 3},${frameY + frameH + 9}`}
                    fill="#C28229"
                  />

                  {/* Outer X Dimension Line */}
                  <line x1={frameX} y1="18" x2={frameX} y2={frameY - 4} stroke="#475569" strokeWidth="0.9" />
                  <line x1={frameX + frameW} y1="18" x2={frameX + frameW} y2={frameY - 4} stroke="#475569" strokeWidth="0.9" />
                  <line
                    x1={frameX + 3}
                    y1="24"
                    x2={frameX + frameW - 3}
                    y2="24"
                    stroke="#94A3B8"
                    strokeWidth="1"
                    markerStart="url(#dim-arrow)"
                    markerEnd="url(#dim-arrow)"
                  />
                  <rect x={frameX + frameW / 2 - 60} y="15" width="120" height="17" fill="#070C17" />
                  <text
                    x={frameX + frameW / 2}
                    y="27"
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    MAX X {formatDimension(refX, unit)}
                  </text>

                  {/* Outer Y Dimension Line */}
                  <line x1="20" y1={frameY} x2={frameX - 4} y2={frameY} stroke="#475569" strokeWidth="0.9" />
                  <line x1="20" y1={frameY + frameH} x2={frameX - 4} y2={frameY + frameH} stroke="#475569" strokeWidth="0.9" />
                  <line
                    x1="28"
                    y1={frameY + 3}
                    x2="28"
                    y2={frameY + frameH - 3}
                    stroke="#94A3B8"
                    strokeWidth="1"
                    markerStart="url(#dim-arrow)"
                    markerEnd="url(#dim-arrow)"
                  />
                  <text
                    x="20"
                    y={frameY + frameH / 2}
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    transform={`rotate(-90 20 ${frameY + frameH / 2})`}
                  >
                    MAX Y {formatDimension(refY, unit)}
                  </text>

                  {/* Scaled Buyer Workpiece */}
                  {evaluation.status !== 'invalid' && (
                    <g>
                      <rect
                        x={partX}
                        y={partY}
                        width={clampedPartW}
                        height={clampedPartH}
                        fill={fillAccent}
                        stroke={strokeAccent}
                        strokeWidth="1.75"
                        style={{ transition: 'all 200ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                      />
                      <line
                        x1={partX + Math.min(partW, frameW) / 2}
                        y1={partY + 8}
                        x2={partX + Math.min(partW, frameW) / 2}
                        y2={partY + Math.min(partH, frameH) - 8}
                        stroke={strokeAccent}
                        strokeOpacity="0.6"
                        strokeWidth="0.8"
                        strokeDasharray="3 3"
                      />
                      <line
                        x1={partX + 8}
                        y1={partY + Math.min(partH, frameH) / 2}
                        x2={partX + Math.min(partW, frameW) - 8}
                        y2={partY + Math.min(partH, frameH) / 2}
                        stroke={strokeAccent}
                        strokeOpacity="0.6"
                        strokeWidth="0.8"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={partX + Math.min(partW, frameW) / 2}
                        y={partY + Math.min(partH, frameH) / 2 - 4}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        WORKPIECE
                      </text>
                      <text
                        x={partX + Math.min(partW, frameW) / 2}
                        y={partY + Math.min(partH, frameH) / 2 + 12}
                        textAnchor="middle"
                        fill="#E2E8F0"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {formatDimension(evaluation.normalized.xMm, unit)} × {formatDimension(evaluation.normalized.yMm, unit)}
                      </text>
                    </g>
                  )}

                  {/* Bottom Z-Depth & Datum Annotation */}
                  <text
                    x={frameX + frameW / 2}
                    y="268"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    DATUM A · Z DEPTH {formatDimension(evaluation.normalized.zMm, unit)} / MAX {formatDimension(evaluation.referenceEnvelope.maxZmm, unit)}
                  </text>
                </svg>
              </div>
            </div>

            {/* Qualified Machine Comparison Table */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-medium text-slate-300">
                  Qualified Machines ({evaluation.matchedMachines.length})
                </h4>
                <span className="font-mono text-[11px] text-slate-400">Clearance &amp; travel fit</span>
              </div>

              {evaluation.matchedMachines.length > 0 ? (
                <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                  {evaluation.matchedMachines.slice(0, 3).map((match) => (
                    <div
                      key={match.machine.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{match.machine.model}</p>
                        <p className="font-mono text-xs text-slate-400 tabular-nums-strict mt-0.5">
                          {match.machine.control} · Margin X +{formatDimension(match.clearanceXmm, unit)} / Y +{formatDimension(match.clearanceYmm, unit)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="w-16 h-1.5 bg-white/[0.10] overflow-hidden hidden sm:block">
                          <div
                            className={`h-full transition-all duration-200 ${
                              match.utilizationPct >= 92 ? 'bg-amber-400' : 'bg-[#38BDF8]'
                            }`}
                            style={{ width: `${Math.min(match.utilizationPct, 100)}%` }}
                          />
                        </div>
                        <span
                          className={`font-mono text-xs tabular-nums-strict ${
                            match.utilizationPct >= 92 ? 'text-amber-300' : 'text-[#7DD3FC]'
                          }`}
                        >
                          {match.utilizationPct}% fit
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-4 px-4 border border-white/[0.08] bg-[#070C17] text-sm text-slate-300 leading-relaxed">
                  Attach your drawing to the RFQ desk below—our Mississauga engineering team
                  evaluates multi-setup indexing and heavy rigging plans within 1 business day.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
