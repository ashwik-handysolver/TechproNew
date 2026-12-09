export type MachineCategory =
  | 'horizontal-boring'
  | 'cnc-milling'
  | 'heavy-lathes'
  | 'welding-handling';

export type ProcessType =
  | 'horizontal-boring'
  | 'cnc-milling'
  | 'heavy-turning'
  | 'cwb-welding'
  | 'assembly';

export type SectorType =
  | 'steel'
  | 'mining'
  | 'power-generation'
  | 'automation-oem';

export interface MachineSpec {
  id: string;
  model: string;
  category: MachineCategory;
  categoryLabel: string;
  axes: string;
  control: string;
  maxXmm: number;
  maxYmm: number;
  maxZmm: number;
  spindleOrCapacity: string;
  maxWeightKg: number;
  repeatabilityMm: number;
  notes: string;
  supportedProcesses: ProcessType[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
  specs: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  filterCategory: MachineCategory;
  span: 'wide' | 'narrow';
}

export interface CaseStudy {
  id: string;
  drawingCode: string;
  title: string;
  sector: SectorType;
  sectorLabel: string;
  clientType: string;
  material: string;
  envelopeMm: string;
  weightKg: number;
  tolerance: string;
  machineUsed: string;
  leadTime: string;
  summary: string;
  challenge: string;
  execution: string[];
  inspectionOutcome: string;
  image?: string;
  imageAlt?: string;
}

export const SHOP_IMAGES = {
  heroBoring: '/src/assets/images/hero_tos_boring_mill_1796814948953.jpg',
  cwbWelding: '/src/assets/images/cap_cwb_welding_1796814952525.jpg',
  craneAssembly: '/src/assets/images/cap_heavy_crane_assembly_1796814950839.jpg',
  steelMillChock: '/src/assets/images/project_steel_mill_chock_1796814951435.jpg',
  miningGearHousing: '/src/assets/images/project_mining_gear_housing_1796814953546.jpg',
} as const;

export const CRANE_LIMIT_KG = 9072; // 10 short tons = 20,000 lbs = 9,072 kg

export const MACHINE_INVENTORY: MachineSpec[] = [
  {
    id: 'tos-whq-138',
    model: 'TOS WHQ 13.8 CNC Horizontal Boring Mill',
    category: 'horizontal-boring',
    categoryLabel: 'Horizontal Boring',
    axes: '5-Axis CNC + Rotary Table',
    control: 'Heidenhain 426',
    maxXmm: 3500,
    maxYmm: 2500,
    maxZmm: 1250,
    spindleOrCapacity: '125 mm Spindle · W-Axis Quill',
    maxWeightKg: 9072,
    repeatabilityMm: 0.013,
    notes: 'Primary large-envelope boring mill for heavy housings, weldments, and multi-face line boring.',
    supportedProcesses: ['horizontal-boring', 'cnc-milling'],
  },
  {
    id: 'tos-whn-138',
    model: 'TOS WHN 13.8 CNC Horizontal Boring Mill',
    category: 'horizontal-boring',
    categoryLabel: 'Horizontal Boring',
    axes: '5-Axis CNC + Rotary Table',
    control: 'Heidenhain 426',
    maxXmm: 3500,
    maxYmm: 2000,
    maxZmm: 1250,
    spindleOrCapacity: '125 mm Spindle · 3.5m × 2.0m',
    maxWeightKg: 9072,
    repeatabilityMm: 0.013,
    notes: 'Dedicated to heavy gearboxes, steel mill bearing chocks, and multi-side datum machining.',
    supportedProcesses: ['horizontal-boring', 'cnc-milling'],
  },
  {
    id: 'tos-whn-13a',
    model: 'TOS WHN 13-A CNC Horizontal Boring Mill',
    category: 'horizontal-boring',
    categoryLabel: 'Horizontal Boring',
    axes: '5-Axis CNC + Rotary Table',
    control: 'Heidenhain 415',
    maxXmm: 3500,
    maxYmm: 2000,
    maxZmm: 1250,
    spindleOrCapacity: '125 mm Spindle · Heavy Rigid Frame',
    maxWeightKg: 8500,
    repeatabilityMm: 0.015,
    notes: 'High-torque roughing and precision finish boring on forged and welded industrial structures.',
    supportedProcesses: ['horizontal-boring', 'cnc-milling'],
  },
  {
    id: 'tos-whn-10',
    model: 'TOS WHN-10 CNC Horizontal Boring Mill',
    category: 'horizontal-boring',
    categoryLabel: 'Horizontal Boring',
    axes: '4-Axis CNC + Rotary Table',
    control: 'Heidenhain 426',
    maxXmm: 1270,
    maxYmm: 1016,
    maxZmm: 900,
    spindleOrCapacity: '100 mm Spindle · 50" × 40" Travel',
    maxWeightKg: 3000,
    repeatabilityMm: 0.013,
    notes: 'Rapid setup horizontal boring for mid-size manifolds, pump casings, and OEM brackets.',
    supportedProcesses: ['horizontal-boring', 'cnc-milling'],
  },
  {
    id: 'smart-bridge-vmc',
    model: 'SMART Double-Column Vertical Bridge Mill',
    category: 'cnc-milling',
    categoryLabel: 'CNC Milling',
    axes: '3-Axis CNC Bridge',
    control: 'Fanuc Series CNC',
    maxXmm: 2200,
    maxYmm: 1300,
    maxZmm: 760,
    spindleOrCapacity: 'CAT 50 High-Torque Spindle',
    maxWeightKg: 4500,
    repeatabilityMm: 0.01,
    notes: 'Flatness milling, precision bolt patterns, and heavy plate machining for automation bases.',
    supportedProcesses: ['cnc-milling'],
  },
  {
    id: 'haas-vmc-line',
    model: 'Haas VF-Series CNC Vertical Machining Centers',
    category: 'cnc-milling',
    categoryLabel: 'CNC Milling',
    axes: '3 & 4-Axis CNC',
    control: 'Haas NGC',
    maxXmm: 1270,
    maxYmm: 660,
    maxZmm: 635,
    spindleOrCapacity: '12,000 RPM · Repeatable OEM Runs',
    maxWeightKg: 1500,
    repeatabilityMm: 0.008,
    notes: 'Tight-tolerance production batches, prototype blocks, and multi-operation fixtures.',
    supportedProcesses: ['cnc-milling'],
  },
  {
    id: 'tos-sui-100',
    model: 'TOS SUI-100 Heavy Industrial Engine Lathe',
    category: 'heavy-lathes',
    categoryLabel: 'Heavy Lathes',
    axes: '2-Axis Heavy Turning',
    control: 'DRO Precision Manual',
    maxXmm: 3000,
    maxYmm: 1000,
    maxZmm: 1000,
    spindleOrCapacity: '1,000 mm Swing × 3,000 mm Centers',
    maxWeightKg: 4000,
    repeatabilityMm: 0.02,
    notes: 'Large industrial shafts, mill rolls, bearing journals, and concentric flange facing.',
    supportedProcesses: ['heavy-turning'],
  },
  {
    id: 'tos-su71b',
    model: 'TOS SU71-B & SUI-40 Precision Lathes',
    category: 'heavy-lathes',
    categoryLabel: 'Heavy Lathes',
    axes: '2-Axis Turning',
    control: 'DRO Precision Manual',
    maxXmm: 2000,
    maxYmm: 710,
    maxZmm: 710,
    spindleOrCapacity: '710 mm Swing × 2,000 mm Centers',
    maxWeightKg: 2000,
    repeatabilityMm: 0.015,
    notes: 'Bushings, sleeves, custom couplings, and repair turning for industrial maintenance.',
    supportedProcesses: ['heavy-turning'],
  },
  {
    id: 'cwb-weld-bay',
    model: 'CWB-Certified Heavy Fabrication & Crane Bay',
    category: 'welding-handling',
    categoryLabel: 'Welding & Handling',
    axes: 'MIG / TIG / Stick · CSA W47.1',
    control: '10-Ton Overhead Bridge Crane',
    maxXmm: 4200,
    maxYmm: 2800,
    maxZmm: 2400,
    spindleOrCapacity: '10-Ton Lift · Mild, Stainless & Aluminum',
    maxWeightKg: 9072,
    repeatabilityMm: 0.5,
    notes: 'Complete cut, form, CWB-certified weldment fabrication, and stress-relieved pre-machining prep.',
    supportedProcesses: ['cwb-welding', 'assembly'],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'horizontal-boring',
    index: '01.',
    title: 'Large-Format CNC Horizontal Boring',
    summary: 'Four TOS CNC horizontal boring mills built for multi-ton castings, welded frames, and concentric line-boring.',
    detail:
      'Machine all four faces in a single rotary-table clamping to preserve geometric true position, perpendicularity, and bore coaxiality across workpieces up to 3.5 m × 2.5 m.',
    specs: ['TOS WHQ 13.8 & WHN 13.8', '3,500 × 2,500 mm travel', 'Heidenhain 426 CNC', '±0.013 mm repeatability'],
    image: SHOP_IMAGES.heroBoring,
    imageAlt: 'Large steel turbine housing undergoing CNC horizontal boring on a TOS rotary table mill',
    imagePosition: 'object-center',
    filterCategory: 'horizontal-boring',
    span: 'wide',
  },
  {
    id: 'cwb-welding',
    index: '02.',
    title: 'CWB-Certified Welding & Heavy Fabrication',
    summary: 'Single-source weldments cut, formed, CWB-welded, and finish-machined under one Mississauga roof.',
    detail:
      'Eliminate vendor handoffs between fabricators and machine shops. Our CWB-certified welders execute MIG, TIG, and stick assemblies in structural mild steel, stainless steel, and aluminum.',
    specs: ['CWB Certified Welders', 'MIG / TIG / Stick', 'Plasma cutting & brake forming', 'Direct transfer to boring mills'],
    image: SHOP_IMAGES.cwbWelding,
    imageAlt: 'CWB certified welder executing structural weldment passes on heavy steel beams',
    imagePosition: 'object-center',
    filterCategory: 'welding-handling',
    span: 'narrow',
  },
  {
    id: 'cnc-milling-turning',
    index: '03.',
    title: 'CNC Milling, Bridge Machining & Heavy Turning',
    summary: 'High-rigidity vertical bridge mills, Haas VMCs, and heavy TOS lathes for shafts, plates, and OEM runs.',
    detail:
      'From 1,000 mm swing shafts on our TOS SUI-100 lathe to repeatable precision manifolds and baseplates on SMART and Haas machining centers, we handle both urgent one-offs and recurring schedules.',
    specs: ['TOS SUI-100 (1,000 mm swing)', 'SMART Bridge Mill (2.2 m X)', 'Haas CNC VMCs', 'Prototypes to OEM production'],
    filterCategory: 'cnc-milling',
    span: 'narrow',
  },
  {
    id: 'heavy-assembly',
    index: '04.',
    title: 'Heavy Component Handling & Mechanical Assembly',
    summary: '10-ton overhead crane coverage across fabrication, machining, and final inspection bays.',
    detail:
      'Safe in-house rigging for multi-ton industrial sub-assemblies, press-fit bearing installations, hydraulic/pneumatic line support, and complete mill equipment rebuilds ready for direct plant installation.',
    specs: ['10-ton overhead crane', 'Bearing & bushing fit-up', 'Mill equipment rebuilds', 'Direct flatbed loading'],
    image: SHOP_IMAGES.craneAssembly,
    imageAlt: 'Machined industrial manifold and shaft assembly rigged beneath an overhead crane inside the shop bay',
    imagePosition: 'object-bottom',
    filterCategory: 'welding-handling',
    span: 'wide',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'steel-mill-chock',
    drawingCode: 'DWG-TP-4092',
    title: 'Hot Strip Mill Backup Roll Bearing Chock',
    sector: 'steel',
    sectorLabel: 'Steel Mills',
    clientType: 'Integrated Canadian Steel Producer',
    material: 'AISI 4140 Forged Alloy Steel',
    envelopeMm: '1,620 × 1,380 × 740 mm',
    weightKg: 3850,
    tolerance: 'Ø640 H7 (+0.080 / -0.000 mm)',
    machineUsed: 'TOS WHN 13.8 CNC Boring Mill',
    leadTime: '14 Business Days',
    summary:
      'Finish boring, oil-gallery gun-drilling, and wear-plate pocket milling on a 3.85-ton rolling mill bearing chock with H7 concentric bore tolerances.',
    challenge:
      'Required zero-taper cylindricity across a 580 mm bore depth and parallel slideway datum faces to eliminate premature bearing fatigue under rolling loads.',
    execution: [
      'Indicated raw forging stock on TOS WHN 13.8 rotary table to balance wall thickness across both bearing faces.',
      'Rough and semi-finish bored using damped 125 mm bar with thermal stabilization dwell before final H7 pass.',
      'Indexed 90° and 180° in a single setup to mill bronze liner pockets and drill/tap lubrication ports.',
    ],
    inspectionOutcome: 'Verified 0.009 mm roundness and 0.012 mm face parallelism with calibrated bore gauges and full QA dimension sheet.',
    image: SHOP_IMAGES.steelMillChock,
    imageAlt: 'Newly CNC-machined forged steel rolling mill bearing chock beside a dial caliper on an inspection plate',
  },
  {
    id: 'mining-gear-housing',
    drawingCode: 'DWG-TP-3817',
    title: 'Primary Crusher Drivetrain Gearbox Housing',
    sector: 'mining',
    sectorLabel: 'Mining',
    clientType: 'Heavy Mining Equipment OEM',
    material: 'CSA G40.21 300W Heavy Structural Steel Plate',
    envelopeMm: '2,840 × 1,920 × 1,140 mm',
    weightKg: 6420,
    tolerance: '±0.025 mm Bore Center Distance',
    machineUsed: 'CWB Weld Bay + TOS WHQ 13.8 CNC',
    leadTime: '21 Business Days',
    summary:
      'Full turnkey CWB structural fabrication and 5-axis line boring of a 6.4-ton twin-shaft mining gearbox housing with gusseted rib reinforcement.',
    challenge:
      'Maintaining ±0.025 mm shaft center-to-center spacing across a heavily welded 50 mm plate structure without distortion during final machining.',
    execution: [
      'Cut, beveled, and CWB-welded full structural housing and internal gussets per CSA W47.1 procedures.',
      'Coordinated thermal stress-relief prior to setting the 6.4-ton weldment on the TOS WHQ 13.8 using the 10-ton overhead crane.',
      'Milled mounting base flange and line-bored three concentric bearing journals in a single indexed clamping.',
    ],
    inspectionOutcome: 'Passed ultrasonic weld inspection and final dimensional sign-off on first article; led to recurring quarterly OEM releases.',
    image: SHOP_IMAGES.miningGearHousing,
    imageAlt: 'Heavy welded and line-bored structural steel mining gearbox housing mounted on a horizontal boring mill bed',
  },
  {
    id: 'hydro-wicket-ring',
    drawingCode: 'DWG-TP-4410',
    title: 'Hydroelectric Turbine Bearing Support Housing',
    sector: 'power-generation',
    sectorLabel: 'Power Generation',
    clientType: 'Ontario Power Generation Tier 1 Contractor',
    material: 'ASTM A516 Gr. 70 & 304L Stainless Cladding',
    envelopeMm: '2,450 × 2,180 × 980 mm',
    weightKg: 5180,
    tolerance: '0.020 mm Total Flatness & Concentricity',
    machineUsed: 'TOS WHQ 13.8 + TOS SUI-100 Lathe',
    leadTime: '18 Business Days',
    summary:
      'Precision machining and stainless-steel seal-ring boring for a refurbished hydro turbine guide-bearing assembly during a scheduled plant outage.',
    challenge:
      'Outage window allowed zero schedule slip while requiring full material traceability and matching machined fit against legacy field mating flanges.',
    execution: [
      'Reverse-measured field mating flange geometry and built datum alignment program on Heidenhain 426 control.',
      'Machined primary internal bore and 36-bolt flange circle on TOS WHQ 13.8; turned companion bronze and stainless seal rings on TOS SUI-100.',
      'Trial-fitted complete sub-assembly in the crane bay before crating for direct hydro station delivery.',
    ],
    inspectionOutcome: 'Delivered 2 days ahead of outage milestone; bolted cleanly onto existing turbine shaft housing with zero field rework.',
  },
  {
    id: 'automation-gantry-base',
    drawingCode: 'DWG-TP-4605',
    title: 'Robotic Welding Cell Precision Gantry Base',
    sector: 'automation-oem',
    sectorLabel: 'Automation & OEM',
    clientType: 'Automotive Tier 1 Automation Integrator',
    material: 'HSS Structural Tubing & 38 mm A36 Plate',
    envelopeMm: '3,320 × 1,640 × 680 mm',
    weightKg: 2940,
    tolerance: '0.030 mm Linear Rail Coplanarity over 3.3 m',
    machineUsed: 'CWB Weld Bay + TOS WHN 13-A',
    leadTime: '12 Business Days',
    summary:
      'Fabricated and precision-machined 3.3-meter robotic transfer base featuring continuous milled linear rail datum pads and tapped dowel patterns.',
    challenge:
      'Achieving 0.030 mm coplanarity across dual 3.2-meter linear guideway pads so servo gantries run smoothly without shimming.',
    execution: [
      'Fabricated heavy tubular steel weldment with continuous CWB structural seams and integrated leveling pads.',
      'Face-milled both linear rail datum shoulders and reference edges in a single long-bed pass on the TOS WHN 13-A.',
      'Drilled, reamed, and tapped 84 mounting and dowel locations to ±0.020 mm positional accuracy.',
    ],
    inspectionOutcome: 'Linear rails mounted directly with zero shimming required; reduced customer cell commissioning time by 3 days.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      'Moving our 6-ton crusher housings to TechPro eliminated a two-week delay between our fabricator and boring shop. Every bearing bore arrived on tolerance and dropped straight into final assembly.',
    author: 'Martin Kowalski',
    role: 'Director of Manufacturing Engineering',
    organization: 'NorthShield Mining Equipment, Sudbury ON',
  },
  {
    quote:
      'During an unscheduled hot-strip mill outage, TechPro turned around two forged 4140 bearing chocks on their TOS 13.8 in eleven days—complete with bore inspection sheets ready for millwright sign-off.',
    author: 'David Tremblay',
    role: 'Senior Maintenance Procurement Lead',
    organization: 'Great Lakes Flat Rolled Steel, Hamilton ON',
  },
];

export const PROCESS_OPTIONS: { value: ProcessType; label: string }[] = [
  { value: 'horizontal-boring', label: 'Horizontal Boring' },
  { value: 'cnc-milling', label: 'CNC Milling' },
  { value: 'heavy-turning', label: 'Heavy Turning' },
  { value: 'cwb-welding', label: 'CWB Welding & Fabrication' },
  { value: 'assembly', label: 'Turnkey Weld + Machine + Assembly' },
];
