import dims from './images.json';

const W = 'https://techprocanada.com/wp-content/uploads';
export const LOGO = `${W}/2025/08/TechproCanada-Circular-Logo.png`;

export type ImgKey = keyof typeof dims;
/** Optimised local WebP (1920w) or small (720w) variant */
export const img = (k: ImgKey | string, small = false) => `/img/${k}${small ? '-sm' : ''}.webp`;
export const ratio = (k: string) => {
  const d = (dims as Record<string, { w: number; h: number }>)[k];
  return d ? d.w / d.h : 4 / 3;
};

export const SITE = {
  name: 'TechPro Industries Inc.',
  tagline: 'Delivering precision and performance since 2006 — trusted solutions for tomorrow’s industries.',
  address: 'Units 7-8, 1060 Meyerside Drive, Mississauga, ON L5T 1J4, Canada',
  phone: '(905) 795-9454',
  email: 'partha@techprocanada.com',
  mapUrl: 'https://maps.app.goo.gl/fSXG2sWqZ8XWM4hu8',
  linkedin: 'https://www.linkedin.com/company/techpro-industries-inc/',
  contacts: [
    { name: 'Partha', email: 'partha@techprocanada.com', phone: '(905) 795-9454', wa: true },
    { name: 'Kultej Plahay', email: 'k.plahay@techprocanada.com', phone: '(416) 878-4542', wa: true },
  ],
};

export const NAV = [
  { id: 'about', label: 'About Us' },
  { id: 'machines', label: 'Our Machines' },
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
] as const;
export type PageId = 'home' | (typeof NAV)[number]['id'] | 'privacy' | 'terms' | 'notfound';
/** Navigate to a page (optionally pre-filling the quote form with a machine name) */
export type Go = (p: PageId, machine?: string) => void;

export const HERO = {
  kicker: 'TechPro’s Value Proposition :',
  title: 'Precision. Partnership. Performance.',
  body: 'TechPro Industries Inc. is your trusted partner in advanced machining and fabrication solutions. Since 2006, we’ve helped industry leaders turn complex manufacturing challenges into success stories — delivering precision-driven results, on time and on budget.',
  cta: 'Your goals, engineered to perfection.',
};
export const HERO_MACHINES = ['hero1', 'hero2', 'hero3'];

export const FEATURES = [
  { title: 'Solutions That Fit. Service That Lasts', text: 'Custom-built solutions with reliable, lasting performance.' },
  { title: 'Where Quality Meets Industrial Innovation', text: 'Advanced manufacturing is driven by precision and progress.' },
  { title: 'End-to-end Machining, Tailored for You', text: 'Full-service machining designed around your specific needs.' },
];

export const CAPABILITIES = [
  { n: '01', title: 'High-Precision CNC and Manual Machining', img: 'cap1' },
  { n: '02', title: 'Custom Welding and Fabrication Solutions', img: 'cap2' },
  { n: '03', title: 'Industrial Component Manufacturing and Assembly', img: 'cap3' },
];

export const WHY = [
  { n: '01', title: 'Expert Engineers', text: 'Skilled, experienced, and solution-driven.' },
  { n: '02', title: 'Quality Control System', text: 'Tested for top performance.' },
  { n: '03', title: 'Satisfaction Guarantee', text: 'Your happiness, our promise.' },
  { n: '04', title: 'International Business', text: 'Global reach, local impact.' },
  { n: '05', title: 'Unrivalled Workmanship', text: 'Crafted with precision.' },
  { n: '06', title: 'High Professional Staff', text: 'Excellence in every role.' },
];


export interface Machine { name: string; specs: string[]; img?: string }
export interface MachineGroup { id: string; title: string; blurb: string; cover: string; machines: Machine[] }
export const MACHINE_GROUPS: MachineGroup[] = [
  {
    id: 'boring', title: 'Horizontal Boring Mills', blurb: 'Large-format 5-axis CNC boring for heavy housings, weldments and multi-face machining.', cover: 'shop2',
    machines: [
      { name: 'TOS WHN 13.8 CNC Horizontal Boring Mill (5-Axes)', specs: ['Travel: 3.5m x 2m', 'Control: Heidenhain 426', 'Spindle Diameter: 125mm'], img: 'machine1' },
      { name: 'TOS WHN 13-A CNC Horizontal Boring Mill (5-Axes)', specs: ['Travel: 3.5m x 2m', 'Control: Heidenhain 415', 'Spindle Diameter: 125mm'], img: 'machine2' },
      { name: 'TOS WHQ 13.8 CNC Horizontal Boring Mill (5-Axes)', specs: ['Travel: 3.5m x 2.5m', 'Control: Heidenhain 426', 'Spindle Diameter: 125mm'], img: 'machine3' },
      { name: 'TOS WHN-10 CNC Horizontal Boring Mill', specs: ['Travel: 50in x 40in', 'Control: Heidenhain 426', 'Spindle Diameter: 100mm'] },
    ],
  },
  {
    id: 'smart', title: 'SMART Vertical & Bridge Machining Centers', blurb: 'CAT50 vertical and bridge-type machining centers for plates, bases and large components.', cover: 'svc10',
    machines: [
      { name: 'SMART SM1565 Vertical Machining Center', specs: ['X: 59.06" (1500mm), Y: 25.59" (650mm), Z: 24.02" (610mm)', 'CAT50 spindle', '36 ATC positions'] },
      { name: 'SMART SW-316 Bridge Mill Machining Center', specs: ['X: 122.05" (3050mm), Y: 62.99" (1600mm), Z: 30.71" (780mm)', 'CAT50 spindle', '40 ATC positions'] },
      { name: 'SMART SM1370-50 Vertical Machining Center', specs: ['X: 51.18" (1300mm), Y: 27.56" (700mm), Z: 25.98" (660mm)', 'CAT50 spindle'] },
    ],
  },
  {
    id: 'haas', title: 'HAAS Vertical Milling Machines', blurb: 'Repeatable, high-speed vertical milling for production runs and precision parts.', cover: 'g45',
    machines: [
      { name: 'Haas VF7', specs: ['X Axis 84.00 in 2134 mm', 'Y Axis 32.00 in 813 mm', 'Z Axis 30.00 in 762 mm', 'CAT40 spindle', '30 ATC'] },
      { name: 'Haas VF2', specs: ['X Axis 30.00 in 762 mm', 'Y Axis 16.00 in 406 mm', 'Z Axis 20.00 in 508 mm', 'CAT40 spindle', '20 ATC'] },
    ],
  },
  {
    id: 'lathes', title: 'Lathes', blurb: 'Heavy-duty turning for long shafts, rolls and large-diameter components.', cover: 'g41',
    machines: [
      { name: 'TOS SUI-100', specs: ['Max Swing Over Bed: 42”', 'Distance Between Centers: 236”'] },
      { name: 'TOS SU71-B', specs: ['Max Swing Over Bed: 22”', 'Distance Between Centers: 120”'] },
      { name: 'TOS SUI-40', specs: ['Max Swing Over Bed: 18”', 'Distance Between Centers: 48”'] },
    ],
  },
];
export const HOME_MACHINES = MACHINE_GROUPS[0].machines.slice(0, 3);

export const BENEFITS = [
  'Reverse Engineering',
  'Prototype Development & Iterative Testing',
  'Full-Service Welding & Fabrication',
  'Mechanical Fitting & Precision Assembly',
  'Heavy-Duty Material Handling (10-ton capacity)',
  'Pipe Threading & Line Crimping (Hydraulic, Pneumatic, Water)',
];

export const PROCESS = [
  { n: '01', title: 'Design and Planning', text: 'We begin by understanding your goals and creating a tailored blueprint to ensure your project starts on the right foundation.' },
  { n: '02', title: 'Component Sourcing', text: 'We carefully identify and procure high-quality components to guarantee reliable performance and cost efficiency.' },
  { n: '03', title: 'Testing and Quality', text: 'Each element undergoes rigorous testing to maintain high standards and eliminate any defects before deployment.' },
  { n: '04', title: 'Final Assembly', text: 'All parts come together in the final stage with precision and care, ready to deliver the expected outcomes seamlessly.' },
];
export const PROCESS_LONG = [
  'At TechPro Industries Inc., our design and planning process integrates precision engineering, customer collaboration, and advanced manufacturing strategies to ensure every solution is tailored for performance, quality, and efficiency.',
  'At TechPro Industries Inc., component sourcing is driven by quality, reliability, and lead-time efficiency — partnering with trusted suppliers to ensure every part meets our exacting standards for performance and durability.',
  'At TechPro Industries Inc., testing and quality assurance are embedded at every stage of production, using rigorous inspection protocols and advanced measurement tools to guarantee each component meets or exceeds industry and customer specifications.',
  'At TechPro Industries Inc., final assembly is executed with precision and care, ensuring that all components integrate seamlessly into fully functional systems that are ready for immediate deployment and long-term performance.',
];

export interface ServiceItem { t: string; d: string; img: string }
export const SERVICE_GROUPS: { id: string; title: string; items: ServiceItem[] }[] = [
  {
    id: 'steel', title: 'Steel & Metal Processing',
    items: [
      { t: 'Precision CNC Machining', img: 'svc1', d: 'We specialize in high-tolerance component manufacturing using advanced CNC horizontal boring mills, vertical machining centers, and lathes. From rollers and housings to structural supports and complex assemblies, our capabilities are ideal for heavy-duty steel applications.' },
      { t: 'Custom Welding & Fabrication', img: 'svc2', d: 'Our CWB-certified welders provide MIG, TIG, and stick welding services for structural and mechanical components. Combined with plasma cutting, brake press forming, and large-capacity clamping tables, we can tackle projects of all sizes with speed and accuracy.' },
      { t: 'Reverse Engineering & Rebuilds', img: 'svc3', d: 'Whether replicating worn components or improving legacy designs, our reverse engineering services help steel producers reduce downtime and improve equipment performance.' },
    ],
  },
  {
    id: 'mining', title: 'Mining & Heavy Equipment',
    items: [
      { t: 'Component Machining & Overhaul Support', img: 'svc4', d: 'We manufacture, repair, and recondition mining equipment parts, including bearing housings, gearboxes, shafts, brackets, and custom frames. Our machining capabilities support oversized and rugged components essential to mining operations.' },
      { t: 'Fabrication & Assembly of Heavy Structures', img: 'svc5', d: 'With 10-ton crane capacity and 10’ x 40’ clamping tables, we handle large-scale fabrications, subassemblies, and heavy-duty reinforcements required for harsh mining environments.' },
      { t: 'Hydraulic & Pneumatic Line Support', img: 'svc6', d: 'We provide pipe threading and crimping for hydraulic, pneumatic, and water lines, ensuring full system readiness and leak-proof performance.' },
    ],
  },
  {
    id: 'power', title: 'Power Generation',
    items: [
      { t: 'Precision Machining for Power Systems', img: 'svc7', d: 'From turbine casings to generator housings and structural frames, we support power gen companies with high-precision components that meet tight tolerances and regulatory requirements.' },
      { t: 'Prototype Development & Custom Parts', img: 'svc8', d: 'We support R&D and maintenance departments with rapid prototyping, one-off builds, and custom parts that support upgrades or repairs to legacy infrastructure.' },
      { t: 'Mechanical Assembly & Final Fit-Up', img: 'svc9', d: 'We offer complete mechanical assembly services for multi-part components and systems, reducing the integration burden on-site and ensuring better quality control.' },
    ],
  },
  {
    id: 'automation', title: 'Automation & Industrial Systems',
    items: [
      { t: 'Machining for Automation Hardware', img: 'svc10', d: 'We manufacture high-precision mounts, brackets, machine bases, and motion system components for industrial automation systems used in manufacturing, packaging, and material handling.' },
      { t: 'Custom Assemblies for Control Systems', img: 'svc11', d: 'We fabricate and assemble frames, control enclosures, and mechanical supports that integrate seamlessly into industrial automation platforms.' },
      { t: 'Future-Focused Innovation', img: 'svc12', d: 'As we grow into automation, we’re aligning our machining capabilities with evolving smart manufacturing needs — combining quality craftsmanship with cutting-edge adaptability.' },
    ],
  },
];

export const VALUES = [
  { t: 'Precision & Accountability', d: 'We take pride in delivering work that meets exact specifications — every time.' },
  { t: 'Customer Commitment', d: 'We go above and beyond to support our clients, keeping communication clear and timelines tight.' },
  { t: 'Continuous Improvement', d: 'From new machining techniques to smart automation, we’re always investing in innovation.' },
  { t: 'Integrity & Respect', d: 'We treat our clients, partners, and team members with honesty, transparency, and fairness.' },
];

const NAMED: Record<string, string> = {
  g01: 'Unwinder Mandrel', g02: 'Uncoiler Housing', g28: 'Gear Case', g29: 'Frame Weldment',
  g30: 'Die Plate', g31: 'Airturn Bars', g32: '96-inch Recoiler Mandrel Wedges',
};
export const GALLERY_CATS = [
  { id: 'housings', label: 'Housings & Frames' },
  { id: 'shafts', label: 'Shafts & Rollers' },
  { id: 'welding', label: 'Welding & Fabrication' },
  { id: 'plates', label: 'Plates & Precision Parts' },
] as const;
const CAT_OF: Record<string, string[]> = {
  housings: ['02', '03', '04', '05', '07', '14', '16', '19', '20', '21', '23', '24', '25', '26', '27', '28', '36', '40'],
  shafts: ['01', '08', '10', '11', '12', '13', '31', '41', '42', '45'],
  welding: ['06', '09', '15', '17', '22', '29', '32', '34'],
  plates: ['18', '30', '33', '35', '37', '38', '39', '43', '44'],
};
export const GALLERY = Array.from({ length: 45 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  const k = `g${n}`;
  const cat = Object.keys(CAT_OF).find((c) => CAT_OF[c].includes(n)) ?? 'housings';
  return { key: k, cat, alt: NAMED[k] ? `${NAMED[k]} — TechPro Industries` : `TechPro Industries shop work ${i + 1}`, cap: NAMED[k] ?? '' };
});
