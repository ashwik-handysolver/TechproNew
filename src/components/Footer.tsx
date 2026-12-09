export function Footer() {
  return (
    <footer className="bg-[#070C17] text-slate-400 border-t border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-semibold text-white tracking-[-0.02em] mb-3">
              TechPro Industries Inc.
            </p>
            <p className="text-sm text-slate-400 leading-[1.68] max-w-sm mb-4">
              Large-format CNC horizontal boring, heavy industrial machining, and CWB-certified
              custom fabrication serving Ontario and North American industry since 2006.
            </p>
            <p className="font-mono text-xs text-slate-400 tabular-nums-strict">
              Units 7–8, 1060 Meyerside Drive, Mississauga, ON L5T 1J4 · (905) 795-9454
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[13px] font-medium text-slate-200 mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#capacity" className="hover:text-white transition-colors">
                  Part Envelope Check
                </a>
              </li>
              <li>
                <a href="#equipment" className="hover:text-white transition-colors">
                  Machine Inventory
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Completed Work
                </a>
              </li>
              <li>
                <a href="#rfq" className="hover:text-white transition-colors">
                  Request Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[13px] font-medium text-slate-200 mb-3.5">
              Core Shop Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>TOS 5-Axis CNC Horizontal Boring (up to 3.5 m × 2.5 m)</li>
              <li>CWB-Certified Structural Welding &amp; Fabrication</li>
              <li>Heavy Industrial Turning &amp; Vertical Bridge Milling</li>
              <li>10-Ton Overhead Crane Handling &amp; Sub-Assembly</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} TechPro Industries Inc. Mississauga, Ontario, Canada.</p>
          <p>CWB Certified Welding · Heavy Precision Machining</p>
        </div>
      </div>
    </footer>
  );
}
