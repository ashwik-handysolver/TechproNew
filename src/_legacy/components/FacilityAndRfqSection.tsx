import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  FileUp,
  Paperclip,
  Trash2,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_OPTIONS, SHOP_IMAGES, type ProcessType } from '../data/techproData';
import {
  generateRfqReference,
  validateDrawingFile,
  validateRfqForm,
  type RfqFormErrors,
  type RfqFormValues,
} from '../utils/capacity';
import { ResilientImage } from './ResilientImage';

export interface AttachedDrawingItem {
  id: string;
  name: string;
  sizeBytes: number;
}

export interface SubmittedRfqRecord {
  reference: string;
  submittedAt: string;
  company: string;
  fullName: string;
  processLabel: string;
  material: string;
  quantity: string;
  fileCount: number;
  attachedSpecNote: string | null;
}

interface FacilityAndRfqSectionProps {
  prefillSpecSummary: string | null;
  prefillProcess: ProcessType | null;
  prefillMaterial?: string | null;
  onClearPrefill: () => void;
}

const FACILITY_PILLARS = [
  {
    index: '01',
    title: 'Single-Roof Heavy Rigging',
    body: '10-ton overhead bridge crane spans our fabrication, horizontal boring, and shipping bays for safe multi-ton load handling and direct flatbed access.',
  },
  {
    index: '02',
    title: 'CWB-Certified Structural Welding',
    body: 'Certified MIG, TIG, and stick weldments in mild steel, stainless steel, and aluminum—fabricated with machining allowances calculated in-house.',
  },
  {
    index: '03',
    title: 'Dimensional Quality Assurance',
    body: 'Every critical bore, flatness datum, and bolt circle is verified with calibrated bore micrometers, height gauges, and written inspection sheets.',
  },
  {
    index: '04',
    title: 'GTA & Hwy 401 / 410 Logistics',
    body: 'Located at 1060 Meyerside Drive in Mississauga—10 minutes from Pearson Airport and direct highway corridors serving Ontario steel and mining belts.',
  },
];

const INITIAL_FORM: RfqFormValues = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  sector: 'steel',
  process: 'horizontal-boring',
  material: '',
  quantity: '1',
  notes: '',
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FacilityAndRfqSection({
  prefillSpecSummary,
  prefillProcess,
  prefillMaterial,
  onClearPrefill,
}: FacilityAndRfqSectionProps) {
  const [form, setForm] = useState<RfqFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<RfqFormErrors>({});
  const [files, setFiles] = useState<AttachedDrawingItem[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submissions, setSubmissions] = useState<SubmittedRfqRecord[]>([]);
  const [latestConfirmation, setLatestConfirmation] = useState<SubmittedRfqRecord | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (prefillProcess) {
      setForm((prev) => ({
        ...prev,
        process: prefillProcess,
        material: prefillMaterial ? prefillMaterial : prev.material,
      }));
    }
  }, [prefillProcess, prefillMaterial]);

  const updateField = <K extends keyof RfqFormValues>(key: K, value: RfqFormValues[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const addValidatedFiles = (incoming: { name: string; size: number }[]) => {
    setFileError(null);
    const accepted: AttachedDrawingItem[] = [];
    for (const f of incoming) {
      const err = validateDrawingFile(f);
      if (err) {
        setFileError(err);
        continue;
      }
      accepted.push({
        id: `${f.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: f.name,
        sizeBytes: f.size,
      });
    }
    if (accepted.length > 0) {
      setFiles((prev) => [...prev, ...accepted]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    addValidatedFiles(selected.map((f) => ({ name: f.name, size: f.size })));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    addValidatedFiles(dropped.map((f) => ({ name: f.name, size: f.size })));
  };

  const handleAttachSamplePackage = () => {
    setFileError(null);
    const sampleNames = new Set(files.map((f) => f.name));
    const toAdd: AttachedDrawingItem[] = [];
    if (!sampleNames.has('Mill_Chock_RevC.step')) {
      toAdd.push({
        id: `sample-step-${Date.now()}`,
        name: 'Mill_Chock_RevC.step',
        sizeBytes: 4_820_000,
      });
    }
    if (!sampleNames.has('Mill_Chock_Tolerance_Sheet.pdf')) {
      toAdd.push({
        id: `sample-pdf-${Date.now() + 1}`,
        name: 'Mill_Chock_Tolerance_Sheet.pdf',
        sizeBytes: 940_000,
      });
    }
    if (toAdd.length > 0) {
      setFiles((prev) => [...prev, ...toAdd]);
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateRfqForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setLatestConfirmation(null);
      return;
    }

    const nextSeq = submissions.length + 1;
    const processObj = PROCESS_OPTIONS.find((p) => p.value === form.process);
    const record: SubmittedRfqRecord = {
      reference: generateRfqReference(nextSeq),
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      company: form.company.trim(),
      fullName: form.fullName.trim(),
      processLabel: processObj ? processObj.label : form.process,
      material: form.material.trim(),
      quantity: form.quantity.trim(),
      fileCount: files.length,
      attachedSpecNote: prefillSpecSummary,
    };

    setSubmissions((prev) => [record, ...prev]);
    setLatestConfirmation(record);
    setErrors({});
    setForm(INITIAL_FORM);
    setFiles([]);
    onClearPrefill();
  };

  return (
    <>
      {/* Mississauga Facility Panoramic Showcase */}
      <section
        id="facility"
        className="scroll-mt-16 bg-[#F6F5F1] py-20 lg:py-28 border-b border-slate-900/[0.08]"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          {/* Header Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#0369A1] mb-3">
                Mississauga Facility · Operating since 2006
              </p>
              <h2
                className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Built for heavy industrial reliability, not brochure promises.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] text-slate-600 leading-[1.68] max-w-md lg:justify-self-end">
              For more than twenty years, plant engineers and OEM buyers across Ontario have
              relied on TechPro Industries when delivery schedules are tight and part geometry
              cannot tolerate rework.
            </p>
          </div>

          {/* Panoramic Shop Floor Anchor */}
          <figure className="mb-14">
            <div className="relative w-full aspect-[16/10] sm:aspect-[21/9] bg-[#070C17] overflow-hidden">
              <ResilientImage
                src={SHOP_IMAGES.craneAssembly}
                alt="TechPro Industries Mississauga heavy manufacturing bay showing a large precision-machined steel manifold and shaft rigged under an overhead crane"
                fallbackLabel="TechPro Mississauga 10-Ton Overhead Crane Bay"
                className="w-full h-full object-cover object-bottom"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070C17]/70 via-transparent to-transparent pointer-events-none"
              />
            </div>
            <figcaption className="pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 border-b border-slate-900/[0.09] pb-4">
              <span>
                Heavy Assembly &amp; Rigging Floor — Units 7–8, 1060 Meyerside Drive, Mississauga, ON
              </span>
              <span className="font-mono text-[#0F172A] tabular-nums-strict">
                43.6426° N, 79.6617° W · 10-Ton Crane Bay
              </span>
            </figcaption>
          </figure>

          {/* Open Editorial Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            <div className="lg:col-span-4 space-y-6">
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Direct Shop &amp; Logistics Contact
              </h3>
              <div className="divide-y divide-slate-900/[0.09] border-t border-b border-slate-900/[0.09] text-sm">
                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#0F172A]">TechPro Industries Inc.</p>
                    <p className="text-slate-600 mt-0.5">
                      Units 7–8, 1060 Meyerside Drive, Mississauga, ON L5T 1J4
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0369A1] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-mono font-medium text-[#0F172A] tabular-nums-strict">
                      (905) 795-9454
                    </p>
                    <p className="text-slate-600 mt-0.5">Direct engineering &amp; quoting desk</p>
                  </div>
                </div>
                <div className="py-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0369A1] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#0F172A]">24-Hour Drawing Review</p>
                    <p className="text-slate-600 mt-0.5">
                      Emergency breakdown machining &amp; scheduled OEM production
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {FACILITY_PILLARS.map((pillar) => (
                <div key={pillar.title} className="pt-5 border-t border-slate-900/[0.10]">
                  <p className="font-mono text-xs font-medium text-[#9A6318] mb-2.5 tabular-nums-strict">
                    {pillar.index}.
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-[1.68]">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Anchor: Engineering Drawing & RFQ Submission Desk */}
      <section id="rfq" className="scroll-mt-16 bg-[#0B1220] hero-ambient-light text-white py-20 lg:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Guidance Column */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#38BDF8] mb-3">
                Request for Quotation
              </p>
              <h2
                className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-white leading-[1.1] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Send your shop drawing for a direct engineering quote.
              </h2>
              <p className="text-[15px] text-slate-300 leading-[1.68] mb-8">
                Attach PDF prints, STEP/IGES 3D models, or DWG/DXF files. Our Mississauga
                estimating and machining leads review every package directly—no call centers or
                intermediaries.
              </p>

              <div className="space-y-5 pt-6 border-t border-white/[0.09] text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <strong className="text-white font-semibold">Strict NDA &amp; Print Confidentiality</strong>
                    <br />
                    Proprietary OEM drawings and CAD assemblies are used solely for estimating and production.
                  </p>
                </div>
                <div className="font-mono text-xs text-slate-400 pt-1 leading-relaxed">
                  Accepted formats: PDF · STEP · STP · DWG · DXF · IGES · ZIP (up to 50 MB per file)
                </div>
              </div>

              {/* Submitted RFQs Session Log */}
              {submissions.length > 0 && (
                <div
                  data-testid="submitted-rfq-log"
                  className="mt-8 p-5 bg-[#111A2D] border border-white/[0.10]"
                >
                  <p className="text-xs font-semibold text-[#7DD3FC] mb-3">
                    Submitted RFQ Log ({submissions.length})
                  </p>
                  <ul className="divide-y divide-white/[0.08] space-y-3">
                    {submissions.map((item) => (
                      <li key={item.reference} className="pt-3 first:pt-0 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-white">{item.reference}</span>
                          <span className="font-mono text-slate-400">{item.submittedAt}</span>
                        </div>
                        <p className="text-slate-300 mt-1">
                          {item.company} · {item.processLabel} · Qty {item.quantity} ({item.material})
                        </p>
                        {item.attachedSpecNote && (
                          <p className="font-mono text-[11px] text-sky-300 mt-1">
                            Envelope: {item.attachedSpecNote}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right: Elevated White High-Legibility RFQ Form Panel */}
            <div className="lg:col-span-7 bg-white text-[#0F172A] border border-white/[0.12] p-6 sm:p-8 lg:p-10 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.55)]">
              {latestConfirmation && (
                <div
                  role="status"
                  data-testid="rfq-confirmation"
                  className="mb-7 p-5 bg-sky-50 border border-sky-200 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#0369A1] mb-1">
                      RFQ Received · Reference {latestConfirmation.reference}
                    </p>
                    <p className="text-sm text-[#0F172A] leading-relaxed">
                      Thank you, {latestConfirmation.fullName}. Your quotation request for{' '}
                      <strong>{latestConfirmation.company}</strong> ({latestConfirmation.processLabel},
                      Qty {latestConfirmation.quantity}
                      {latestConfirmation.fileCount > 0
                        ? `, ${latestConfirmation.fileCount} drawing file${latestConfirmation.fileCount === 1 ? '' : 's'} attached`
                        : ''}
                      ) has been logged for Mississauga engineering review within 1 business day.
                    </p>
                  </div>
                </div>
              )}

              {/* Pre-populated Capacity Spec Banner */}
              {prefillSpecSummary && (
                <div
                  data-testid="rfq-prefill-banner"
                  className="mb-7 p-4 bg-[#F6F5F1] border border-slate-900/[0.12] flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0369A1] mb-1">
                      Attached Engineering Specification
                    </p>
                    <p className="font-mono text-xs text-[#0F172A] tabular-nums-strict">
                      {prefillSpecSummary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClearPrefill}
                    className="text-xs font-medium text-slate-600 hover:text-[#0F172A] underline shrink-0 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-900/[0.08]">
                <p className="font-display text-base font-semibold text-[#0F172A]">
                  Engineering Quotation Request
                </p>
                <p className="text-xs text-slate-500">* Required fields</p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Group 1: Contact & Facility */}
                <fieldset className="space-y-4">
                  <legend className="text-[13px] font-semibold text-[#0F172A] mb-3">
                    <span className="font-mono text-[#9A6318] mr-2">01.</span>{' '}
                    Contact &amp; Facility
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'rfq-name-error' : undefined}
                        placeholder="e.g. Jordan Patel"
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.fullName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="rfq-name-error" className="mt-1 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Company / Facility *
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'rfq-company-error' : undefined}
                        placeholder="e.g. Great Lakes Steel Corp."
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.company
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.company && (
                        <p id="rfq-company-error" className="mt-1 text-xs text-red-700">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'rfq-email-error' : undefined}
                        placeholder="name@company.com"
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.email && (
                        <p id="rfq-email-error" className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Direct Phone *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'rfq-phone-error' : undefined}
                        placeholder="(905) 555-0148"
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.phone
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="rfq-phone-error" className="mt-1 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>
                </fieldset>

                {/* Group 2: Component & Process */}
                <fieldset className="pt-6 border-t border-slate-900/[0.08] space-y-4">
                  <legend className="text-[13px] font-semibold text-[#0F172A] mb-3">
                    <span className="font-mono text-[#9A6318] mr-2">02.</span>{' '}
                    Component &amp; Manufacturing Scope
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="rfq-process" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Primary Process *
                      </label>
                      <select
                        id="rfq-process"
                        value={form.process}
                        onChange={(e) => updateField('process', e.target.value as ProcessType)}
                        className="w-full h-11 px-3 bg-white border border-slate-300 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                      >
                        {PROCESS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="rfq-material" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Material Grade *
                      </label>
                      <input
                        id="rfq-material"
                        type="text"
                        value={form.material}
                        onChange={(e) => updateField('material', e.target.value)}
                        aria-invalid={Boolean(errors.material)}
                        aria-describedby={errors.material ? 'rfq-material-error' : undefined}
                        placeholder="e.g. 4140, A36, 304L"
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.material
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.material && (
                        <p id="rfq-material-error" className="mt-1 text-xs text-red-700">
                          {errors.material}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-qty" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Quantity *
                      </label>
                      <input
                        id="rfq-qty"
                        type="number"
                        min="1"
                        step="1"
                        value={form.quantity}
                        onChange={(e) => updateField('quantity', e.target.value)}
                        aria-invalid={Boolean(errors.quantity)}
                        aria-describedby={errors.quantity ? 'rfq-qty-error' : undefined}
                        className={`w-full h-11 px-3.5 bg-white border rounded-xs font-mono text-sm text-[#0F172A] tabular-nums-strict focus:outline-none focus:ring-2 focus:ring-[#0284C7]/20 ${
                          errors.quantity
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.quantity && (
                        <p id="rfq-qty-error" className="mt-1 text-xs text-red-700">
                          {errors.quantity}
                        </p>
                      )}
                    </div>
                  </div>
                </fieldset>

                {/* Group 3: Drawings & Tolerances */}
                <fieldset className="pt-6 border-t border-slate-900/[0.08] space-y-4">
                  <legend className="text-[13px] font-semibold text-[#0F172A] mb-3">
                    <span className="font-mono text-[#9A6318] mr-2">03.</span>{' '}
                    Technical Drawings &amp; Tolerances
                  </legend>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-slate-700">
                        CAD Models &amp; Print Package
                      </span>
                      <button
                        type="button"
                        onClick={handleAttachSamplePackage}
                        className="text-xs font-semibold text-[#0369A1] hover:text-[#0F172A] underline cursor-pointer"
                      >
                        Attach sample STEP + PDF package
                      </button>
                    </div>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`border border-dashed p-6 text-center transition-colors ${
                        isDragging
                          ? 'border-[#0284C7] bg-sky-50/70'
                          : 'border-slate-900/[0.18] bg-[#F6F5F1]'
                      }`}
                    >
                      <FileUp className="w-5 h-5 text-slate-500 mx-auto mb-2" aria-hidden="true" />
                      <p className="text-sm text-slate-700 mb-1">
                        Drag and drop PDF, STEP, DWG, or DXF files here, or{' '}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="font-semibold text-[#0369A1] hover:text-[#0F172A] underline cursor-pointer"
                        >
                          browse files
                        </button>
                      </p>
                      <p className="font-mono text-xs text-slate-500">
                        Max 50 MB per file · Multiple prints supported
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".pdf,.step,.stp,.dwg,.dxf,.iges,.igs,.zip"
                        onChange={handleFileChange}
                        aria-label="Upload technical drawings or CAD files"
                        className="sr-only"
                      />
                    </div>

                    {fileError && <p className="mt-1.5 text-xs text-red-700">{fileError}</p>}

                    {files.length > 0 && (
                      <ul className="mt-3 divide-y divide-slate-900/[0.07] border border-slate-900/[0.10] bg-white">
                        {files.map((file) => (
                          <li
                            key={file.id}
                            className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <Paperclip className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                              <span className="font-mono text-[#0F172A] truncate">{file.name}</span>
                              <span className="font-mono text-slate-500 shrink-0 tabular-nums-strict">
                                {formatFileSize(file.sizeBytes)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(file.id)}
                              aria-label={`Remove ${file.name}`}
                              className="p-1.5 text-slate-500 hover:text-red-700 cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rfq-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Critical Tolerances, Weld Standards &amp; Target Delivery
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Include bore callouts, CWB inspection notes, stress-relief requirements, or target delivery window..."
                      className="w-full p-3.5 bg-white border border-slate-300 rounded-xs text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
                    />
                  </div>
                </fieldset>

                <div className="pt-4 border-t border-slate-900/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Direct review by Mississauga machining estimators within 1 business day.
                  </p>
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-sm font-semibold text-white btn-primary-industrial rounded-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
                  >
                    Submit Drawing &amp; Request Quote
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
