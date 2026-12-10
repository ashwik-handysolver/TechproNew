import {
  CRANE_LIMIT_KG,
  MACHINE_INVENTORY,
  type MachineSpec,
  type ProcessType,
} from '../data/techproData';

export type UnitSystem = 'metric' | 'imperial';

export interface PartEnvelopeInput {
  length: number; // X axis
  height: number; // Y axis
  depth: number;  // Z axis
  weight: number;
  unit: UnitSystem;
  process: ProcessType;
}

export interface NormalizedPartEnvelope {
  xMm: number;
  yMm: number;
  zMm: number;
  weightKg: number;
}

export interface MatchedMachine {
  machine: MachineSpec;
  clearanceXmm: number;
  clearanceYmm: number;
  clearanceZmm: number;
  utilizationPct: number;
}

export type CapacityFitStatus = 'fits' | 'crane-exceeded' | 'envelope-exceeded' | 'invalid';
export type QualificationTier = 'verified' | 'conditional' | 'exceeds' | 'invalid';

export interface CapacityEvaluation {
  status: CapacityFitStatus;
  qualificationTier: QualificationTier;
  normalized: NormalizedPartEnvelope;
  craneLoadPct: number;
  craneExceeded: boolean;
  matchedMachines: MatchedMachine[];
  primaryMachine: MachineSpec | null;
  referenceEnvelope: { maxXmm: number; maxYmm: number; maxZmm: number };
  summaryMessage: string;
  engineeringNote: string;
}

const MM_PER_INCH = 25.4;
const KG_PER_LB = 0.45359237;

export function mmToInches(mm: number): number {
  return Math.round((mm / MM_PER_INCH) * 10) / 10;
}

export function inchesToMm(inches: number): number {
  return Math.round(inches * MM_PER_INCH);
}

export function kgToLbs(kg: number): number {
  return Math.round(kg / KG_PER_LB);
}

export function lbsToKg(lbs: number): number {
  return Math.round(lbs * KG_PER_LB);
}

export function normalizeEnvelope(input: PartEnvelopeInput): NormalizedPartEnvelope {
  if (input.unit === 'imperial') {
    return {
      xMm: inchesToMm(input.length),
      yMm: inchesToMm(input.height),
      zMm: inchesToMm(input.depth),
      weightKg: lbsToKg(input.weight),
    };
  }
  return {
    xMm: Math.round(input.length),
    yMm: Math.round(input.height),
    zMm: Math.round(input.depth),
    weightKg: Math.round(input.weight),
  };
}

export function formatDimension(mm: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${mmToInches(mm).toLocaleString('en-US', { maximumFractionDigits: 1 })} in`;
  }
  return `${Math.round(mm).toLocaleString('en-US')} mm`;
}

export function formatWeight(kg: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${kgToLbs(kg).toLocaleString('en-US')} lbs`;
  }
  return `${Math.round(kg).toLocaleString('en-US')} kg`;
}

export function evaluatePartCapacity(
  input: PartEnvelopeInput,
  inventory: MachineSpec[] = MACHINE_INVENTORY
): CapacityEvaluation {
  const normalized = normalizeEnvelope(input);
  const processMachines = inventory.filter((m) =>
    m.supportedProcesses.includes(input.process)
  );
  const candidates = processMachines.length > 0 ? processMachines : inventory;

  const referenceEnvelope = candidates.reduce(
    (acc, m) => ({
      maxXmm: Math.max(acc.maxXmm, m.maxXmm),
      maxYmm: Math.max(acc.maxYmm, m.maxYmm),
      maxZmm: Math.max(acc.maxZmm, m.maxZmm),
    }),
    { maxXmm: 3500, maxYmm: 2500, maxZmm: 1250 }
  );

  if (
    !Number.isFinite(normalized.xMm) ||
    !Number.isFinite(normalized.yMm) ||
    !Number.isFinite(normalized.zMm) ||
    !Number.isFinite(normalized.weightKg) ||
    normalized.xMm <= 0 ||
    normalized.yMm <= 0 ||
    normalized.zMm <= 0 ||
    normalized.weightKg <= 0
  ) {
    return {
      status: 'invalid',
      qualificationTier: 'invalid',
      normalized,
      craneLoadPct: 0,
      craneExceeded: false,
      matchedMachines: [],
      primaryMachine: null,
      referenceEnvelope,
      summaryMessage: 'Enter positive dimensions and part weight to verify shop capacity.',
      engineeringNote: 'All axes and mass values must be greater than zero.',
    };
  }

  const craneLoadPct = Math.round((normalized.weightKg / CRANE_LIMIT_KG) * 100);
  const craneExceeded = normalized.weightKg > CRANE_LIMIT_KG;

  const matchedMachines: MatchedMachine[] = candidates
    .filter(
      (m) =>
        normalized.xMm <= m.maxXmm &&
        normalized.yMm <= m.maxYmm &&
        normalized.zMm <= m.maxZmm &&
        normalized.weightKg <= m.maxWeightKg
    )
    .map((machine) => {
      const clearanceXmm = machine.maxXmm - normalized.xMm;
      const clearanceYmm = machine.maxYmm - normalized.yMm;
      const clearanceZmm = machine.maxZmm - normalized.zMm;
      const utilizationPct = Math.round(
        Math.max(
          normalized.xMm / machine.maxXmm,
          normalized.yMm / machine.maxYmm,
          normalized.zMm / machine.maxZmm
        ) * 100
      );
      return {
        machine,
        clearanceXmm,
        clearanceYmm,
        clearanceZmm,
        utilizationPct,
      };
    })
    .sort((a, b) => b.utilizationPct - a.utilizationPct);

  if (craneExceeded) {
    return {
      status: 'crane-exceeded',
      qualificationTier: 'exceeds',
      normalized,
      craneLoadPct,
      craneExceeded: true,
      matchedMachines: [],
      primaryMachine: null,
      referenceEnvelope,
      summaryMessage:
        'Part weight exceeds our 10-ton (9,072 kg / 20,000 lbs) overhead crane limit. Contact engineering to review split-assembly or rigging options.',
      engineeringNote: 'Requires tandem rigging assessment or multi-piece split fabrication plan.',
    };
  }

  if (matchedMachines.length === 0) {
    const withinMultiSetupMargin =
      normalized.xMm <= referenceEnvelope.maxXmm * 1.25 &&
      normalized.yMm <= referenceEnvelope.maxYmm * 1.15 &&
      normalized.zMm <= referenceEnvelope.maxZmm * 1.25;

    return {
      status: 'envelope-exceeded',
      qualificationTier: withinMultiSetupMargin ? 'conditional' : 'exceeds',
      normalized,
      craneLoadPct,
      craneExceeded: false,
      matchedMachines: [],
      primaryMachine: null,
      referenceEnvelope,
      summaryMessage: withinMultiSetupMargin
        ? 'Dimensions exceed single-setup travel but remain within multi-setup indexing range. Submit drawing for fixture review.'
        : 'Dimensions exceed single-setup travel for the selected process. Submit your drawing for multi-setup indexing review.',
      engineeringNote: withinMultiSetupMargin
        ? 'Rotary-table repositioning or dual-clamping sequence can often machine overhangs up to 20–25%.'
        : 'Outside standard bay envelope; engineering review required for feasibility.',
    };
  }

  const primaryMachine = matchedMachines[0].machine;
  const bestHeadroomUtilization = Math.min(...matchedMachines.map((m) => m.utilizationPct));
  const isTightEnvelopeOrCrane = bestHeadroomUtilization >= 92 || craneLoadPct >= 85;

  return {
    status: 'fits',
    qualificationTier: isTightEnvelopeOrCrane ? 'conditional' : 'verified',
    normalized,
    craneLoadPct,
    craneExceeded: false,
    matchedMachines,
    primaryMachine,
    referenceEnvelope,
    summaryMessage: isTightEnvelopeOrCrane
      ? `Conditional fit on ${matchedMachines.length} ${
          matchedMachines.length === 1 ? 'machine' : 'machines'
        } near travel or crane limits. Primary bay: ${primaryMachine.model}.`
      : `Verified fit on ${matchedMachines.length} ${
          matchedMachines.length === 1 ? 'machine' : 'machines'
        }. Recommended primary bay: ${primaryMachine.model}.`,
    engineeringNote: isTightEnvelopeOrCrane
      ? 'High crane load or tight axis clearance—attach print for fixture, sling, and tool-reach confirmation.'
      : 'Standard single-setup clamping and overhead rigging verified with full operating headroom.',
  };
}

export interface RfqFormValues {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  sector: string;
  process: ProcessType;
  material: string;
  quantity: string;
  notes: string;
}

export type RfqFormErrors = Partial<Record<keyof RfqFormValues | 'files', string>>;

export const ALLOWED_DRAWING_EXTENSIONS = [
  '.pdf',
  '.step',
  '.stp',
  '.dwg',
  '.dxf',
  '.iges',
  '.igs',
  '.zip',
];

export const MAX_DRAWING_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export function validateDrawingFile(file: { name: string; size: number }): string | null {
  const lower = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_DRAWING_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return `"${file.name}" is not a supported format. Upload PDF, STEP, STP, DWG, DXF, IGES, or ZIP.`;
  }
  if (file.size > MAX_DRAWING_FILE_BYTES) {
    return `"${file.name}" exceeds the 50 MB per-file limit.`;
  }
  return null;
}

export function validateRfqForm(values: RfqFormValues): RfqFormErrors {
  const errors: RfqFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (!values.company.trim() || values.company.trim().length < 2) {
    errors.company = 'Enter your company or facility name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Enter a work email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address (e.g. name@company.com).';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Enter a direct phone number.';
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!values.material.trim()) {
    errors.material = 'Specify material grade (e.g. 4140, A36, 304L).';
  }

  const qtyNum = Number(values.quantity);
  if (!values.quantity.trim() || !Number.isInteger(qtyNum) || qtyNum < 1) {
    errors.quantity = 'Enter a whole quantity of 1 or more.';
  }

  return errors;
}

export function generateRfqReference(sequenceNumber: number): string {
  const padded = String(4100 + sequenceNumber).padStart(4, '0');
  return `RFQ-TP-2026-${padded}`;
}
