import { Fragment, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  MACHINE_INVENTORY,
  type MachineCategory,
  type MachineSpec,
} from '../data/techproData';
import {
  formatWeight,
  mmToInches,
  type UnitSystem,
} from '../utils/capacity';

export type EquipmentFilter = 'all' | MachineCategory;

interface EquipmentInventorySectionProps {
  unit: UnitSystem;
  onUnitChange: (unit: UnitSystem) => void;
  activeFilter: EquipmentFilter;
  onFilterChange: (filter: EquipmentFilter) => void;
  onQuoteMachine: (machine: MachineSpec) => void;
}

const FILTER_TABS: { id: EquipmentFilter; label: string }[] = [
  { id: 'all', label: 'All Equipment' },
  { id: 'horizontal-boring', label: 'Horizontal Boring' },
  { id: 'cnc-milling', label: 'CNC Milling' },
  { id: 'heavy-lathes', label: 'Heavy Lathes' },
  { id: 'welding-handling', label: 'Welding & Handling' },
];

function formatEnvelopeRow(machine: MachineSpec, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `${mmToInches(machine.maxXmm).toLocaleString()} × ${mmToInches(machine.maxYmm).toLocaleString()} × ${mmToInches(machine.maxZmm).toLocaleString()} in`;
  }
  return `${machine.maxXmm.toLocaleString()} × ${machine.maxYmm.toLocaleString()} × ${machine.maxZmm.toLocaleString()} mm`;
}

function formatRepeatability(mm: number, unit: UnitSystem): string {
  if (unit === 'imperial') {
    return `±${(mm / 25.4).toFixed(4)} in`;
  }
  return `±${mm.toFixed(3)} mm`;
}

export function EquipmentInventorySection({
  unit,
  onUnitChange,
  activeFilter,
  onFilterChange,
  onQuoteMachine,
}: EquipmentInventorySectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredMachines =
    activeFilter === 'all'
      ? MACHINE_INVENTORY
      : MACHINE_INVENTORY.filter((m) => m.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="equipment"
      className="scroll-mt-16 bg-[#F6F5F1] py-20 lg:py-28 border-b border-slate-900/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#0369A1] mb-3">
              Machine Tool Inventory
            </p>
            <h2
              className="font-display text-3xl lg:text-[40px] font-semibold tracking-[-0.03em] text-[#0F172A] leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Heavy-duty TOS boring mills, bridge centers, and turning bays.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              role="tablist"
              aria-label="Filter equipment by bay category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE3] border border-slate-900/[0.08] rounded-xs"
            >
              {FILTER_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onFilterChange(tab.id)}
                    className={`relative px-3.5 py-2 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'text-white' : 'text-slate-700 hover:text-[#0F172A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="equipment-tab-pill"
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
        </div>

        {/* Desktop Hairline-Ruled Specification Table with Expandable Bay Details */}
        <div className="hidden lg:block bg-white border-t border-b border-slate-900/[0.11] overflow-x-auto">
          <table className="w-full text-left border-collapse" data-testid="equipment-table">
            <thead>
              <tr className="border-b border-slate-900/[0.10] text-xs font-semibold text-slate-600 bg-[#FAF9F6]">
                <th scope="col" className="py-4 px-5">
                  Machine / Bay
                </th>
                <th scope="col" className="py-4 px-5">
                  Control &amp; Axes
                </th>
                <th scope="col" className="py-4 px-5">
                  Travel Envelope ({unit === 'metric' ? 'mm' : 'in'})
                </th>
                <th scope="col" className="py-4 px-5">
                  Spindle / Capacity
                </th>
                <th scope="col" className="py-4 px-5 text-right">
                  Max Load ({unit === 'metric' ? 'kg' : 'lbs'})
                </th>
                <th scope="col" className="py-4 px-5 text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/[0.07] text-sm">
              {filteredMachines.map((machine) => {
                const isExpanded = expandedId === machine.id;
                return (
                  <Fragment key={machine.id}>
                    <tr className="group hover:bg-[#FAF9F6] transition-colors duration-150">
                      <td className="py-5 px-5 align-top">
                        <button
                          type="button"
                          onClick={() => toggleExpand(machine.id)}
                          aria-expanded={isExpanded}
                          className="text-left inline-flex items-start gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
                        >
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 shrink-0 mt-0.5 transition-transform duration-150 ${
                              isExpanded ? 'rotate-180 text-[#0369A1]' : 'group-hover:text-slate-600'
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            <span className="block text-[15px] font-semibold text-[#0F172A] tracking-[-0.01em]">
                              {machine.model}
                            </span>
                            <span className="block text-xs text-slate-500 mt-1 max-w-md leading-relaxed">
                              {machine.notes}
                            </span>
                          </span>
                        </button>
                      </td>
                      <td className="py-5 px-5 align-top">
                        <p className="font-mono text-xs font-medium text-[#0F172A]">
                          {machine.control}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">{machine.axes}</p>
                      </td>
                      <td className="py-5 px-5 align-top font-mono text-xs font-medium text-[#0F172A] tabular-nums-strict whitespace-nowrap">
                        {formatEnvelopeRow(machine, unit)}
                      </td>
                      <td className="py-5 px-5 align-top text-xs text-slate-700 leading-relaxed">
                        {machine.spindleOrCapacity}
                      </td>
                      <td className="py-5 px-5 align-top font-mono text-xs font-medium text-[#0F172A] text-right tabular-nums-strict whitespace-nowrap">
                        {formatWeight(machine.maxWeightKg, unit)}
                      </td>
                      <td className="py-5 px-5 align-top text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onQuoteMachine(machine)}
                          aria-label={`Request quote on ${machine.model}`}
                          className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1] hover:text-[#0F172A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-xs"
                        >
                          <span>Quote bay</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="bg-[#FAF9F6]">
                        <td colSpan={6} className="px-11 py-4 text-xs text-slate-600">
                          <div className="flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                              <span>
                                <strong className="text-[#0F172A] font-medium">Repeatability:</strong>{' '}
                                <span className="font-mono tabular-nums-strict">
                                  {formatRepeatability(machine.repeatabilityMm, unit)}
                                </span>
                              </span>
                              <span>
                                <strong className="text-[#0F172A] font-medium">Bay Category:</strong>{' '}
                                {machine.categoryLabel}
                              </span>
                              <span>
                                <strong className="text-[#0F172A] font-medium">Crane Access:</strong>{' '}
                                10-ton overhead bridge crane direct loading
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onQuoteMachine(machine)}
                              className="text-xs font-semibold text-[#0369A1] hover:text-[#0F172A] underline cursor-pointer"
                            >
                              Attach this bay to RFQ
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Tablet & Mobile Recomposed Ruled Specification List */}
        <div className="lg:hidden divide-y divide-slate-900/[0.09] border-t border-b border-slate-900/[0.11] bg-white">
          {filteredMachines.map((machine) => (
            <div key={machine.id} className="p-5 space-y-3">
              <div>
                <p className="text-[15px] font-semibold text-[#0F172A]">{machine.model}</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{machine.notes}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-900/[0.07]">
                <div>
                  <dt className="text-slate-500">Travel (X × Y × Z)</dt>
                  <dd className="font-mono font-medium text-[#0F172A] mt-0.5 tabular-nums-strict">
                    {formatEnvelopeRow(machine, unit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Max Load</dt>
                  <dd className="font-mono font-medium text-[#0F172A] mt-0.5 tabular-nums-strict">
                    {formatWeight(machine.maxWeightKg, unit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Control</dt>
                  <dd className="font-mono text-[#0F172A] mt-0.5">{machine.control}</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Spindle / Bay</dt>
                  <dd className="text-slate-700 mt-0.5">{machine.spindleOrCapacity}</dd>
                </div>
              </dl>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onQuoteMachine(machine)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1] hover:text-[#0F172A] py-1 cursor-pointer"
                >
                  <span>Quote bay</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <p className="tabular-nums-strict">
            Showing <span className="font-mono font-medium text-[#0F172A]">{filteredMachines.length}</span> of{' '}
            <span className="font-mono font-medium text-[#0F172A]">{MACHINE_INVENTORY.length}</span> primary machining and fabrication bays.
          </p>
          <div className="flex items-center gap-3">
            <span>Display units:</span>
            <button
              type="button"
              onClick={() => onUnitChange(unit === 'metric' ? 'imperial' : 'metric')}
              className="font-mono font-medium text-[#0369A1] hover:text-[#0F172A] underline cursor-pointer"
            >
              Switch to {unit === 'metric' ? 'Imperial (in / lbs)' : 'Metric (mm / kg)'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
