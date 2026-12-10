import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import {
  CapacityCheckerSection,
  type CapacityTransferPayload,
} from './components/CapacityCheckerSection';
import {
  EquipmentInventorySection,
  type EquipmentFilter,
} from './components/EquipmentInventorySection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FacilityAndRfqSection } from './components/FacilityAndRfqSection';
import { Footer } from './components/Footer';
import type {
  CaseStudy,
  MachineCategory,
  MachineSpec,
  ProcessType,
} from './data/techproData';
import type { UnitSystem } from './utils/capacity';

export default function App() {
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');
  const [equipmentFilter, setEquipmentFilter] = useState<EquipmentFilter>('all');
  const [rfqSpecSummary, setRfqSpecSummary] = useState<string | null>(null);
  const [rfqProcess, setRfqProcess] = useState<ProcessType | null>(null);
  const [rfqMaterial, setRfqMaterial] = useState<string | null>(null);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCapabilityCategory = (category: MachineCategory) => {
    setEquipmentFilter(category);
    scrollToElement('equipment');
  };

  const handleAttachCapacityToRfq = (payload: CapacityTransferPayload) => {
    setRfqSpecSummary(payload.summary);
    setRfqProcess(payload.process);
    setRfqMaterial(null);
    scrollToElement('rfq');
  };

  const handleQuoteMachine = (machine: MachineSpec) => {
    setRfqSpecSummary(
      `Requested Bay: ${machine.model} (${machine.maxXmm.toLocaleString()} × ${machine.maxYmm.toLocaleString()} × ${machine.maxZmm.toLocaleString()} mm)`
    );
    setRfqProcess(machine.supportedProcesses[0] ?? 'horizontal-boring');
    setRfqMaterial(null);
    scrollToElement('rfq');
  };

  const handleQuoteSimilarStudy = (study: CaseStudy) => {
    setRfqSpecSummary(
      `Reference Project: ${study.title} (${study.drawingCode} · ${study.envelopeMm} · ${study.weightKg.toLocaleString()} kg)`
    );
    setRfqProcess(study.sector === 'automation-oem' ? 'cwb-welding' : 'horizontal-boring');
    setRfqMaterial(study.material);
    scrollToElement('rfq');
  };

  const handleClearPrefill = () => {
    setRfqSpecSummary(null);
    setRfqMaterial(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F5F1] text-[#0F172A]">
        <Navbar onRequestQuote={() => scrollToElement('rfq')} />
        <main className="flex-1">
          <HeroSection
            onRequestQuote={() => scrollToElement('rfq')}
            onJumpToCapacity={() => scrollToElement('capacity')}
          />
          <CapabilitiesSection onSelectCategory={handleSelectCapabilityCategory} />
          <CapacityCheckerSection
            unit={unitSystem}
            onUnitChange={setUnitSystem}
            onAttachToRfq={handleAttachCapacityToRfq}
          />
          <EquipmentInventorySection
            unit={unitSystem}
            onUnitChange={setUnitSystem}
            activeFilter={equipmentFilter}
            onFilterChange={setEquipmentFilter}
            onQuoteMachine={handleQuoteMachine}
          />
          <CaseStudiesSection onQuoteSimilar={handleQuoteSimilarStudy} />
          <FacilityAndRfqSection
            prefillSpecSummary={rfqSpecSummary}
            prefillProcess={rfqProcess}
            prefillMaterial={rfqMaterial}
            onClearPrefill={handleClearPrefill}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
