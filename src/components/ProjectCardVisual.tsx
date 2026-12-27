import type { ProjectItem } from '../data/portfolio';

interface ProjectCardVisualProps {
  project: ProjectItem;
}

export function ProjectCardVisual({ project }: ProjectCardVisualProps) {
  return (
    <div className="crimson-card-backdrop relative flex h-60 w-full items-end justify-center overflow-hidden rounded-xl border border-white/[0.09] px-5 pt-7 sm:h-64 sm:px-7">
      {/* Dramatic subtle overhead red bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 h-40 w-3/4 -translate-x-1/2 rounded-full bg-red-600/25 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-75"
      />

      {/* Sleek floating dark product frame */}
      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-[#0C0C0E] shadow-[0_-10px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#121215] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[10px] text-neutral-400">
            {project.liveUrl
              ? project.liveUrl.replace('https://', '')
              : project.categoryLabel}
          </span>
        </div>

        {/* Distinct Real-Content Showcase Layout per Project */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          {project.schematic === 'itadda' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">NexusIT Hub</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    Batch Directory &amp; Notes
                  </p>
                </div>
                <span className="font-mono text-[10px] text-neutral-500">Year 1 IT</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 pt-3">
                {['Student IDs', 'Campus Poll', 'Leaderboard'].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-3"
                  >
                    <p className="text-[11px] font-medium text-neutral-200">{label}</p>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded bg-white/10">
                      <div className="h-full w-3/4 rounded bg-red-500/80" />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {project.schematic === 'print' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">QR Kiosk Queue</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    Upload to Print Release
                  </p>
                </div>
                <span className="font-mono text-xl font-medium tracking-[0.18em] text-white tabular-nums">
                  4821
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 pt-3 text-[10px] text-neutral-400">
                {['Scan QR', 'Upload File', 'Enter OTP', 'Payment QR'].map((step, i) => (
                  <div
                    key={step}
                    className={`rounded-lg border px-2.5 py-2.5 ${
                      i === 2
                        ? 'border-red-500/50 bg-red-500/10 text-white'
                        : 'border-white/[0.08] bg-white/[0.03]'
                    }`}
                  >
                    <span className="font-mono text-[9px] text-neutral-500">0{i + 1}</span>
                    <p className="mt-1 font-medium leading-tight">{step}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {project.schematic === 'books' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">Student Storefront</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    MHT-CET, JEE &amp; Boards
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-300 tabular-nums">
                  25+ Sold
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 pt-3">
                {[
                  { subject: 'Physics', meta: 'Modules & PYQs' },
                  { subject: 'Chemistry', meta: 'Class 11–12' },
                  { subject: 'Mathematics', meta: 'CET & JEE' },
                ].map((b) => (
                  <div
                    key={b.subject}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-3"
                  >
                    <p className="text-xs font-semibold text-white">{b.subject}</p>
                    <p className="mt-1 text-[10px] text-neutral-500">{b.meta}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {project.schematic === 'deskbot' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">Embedded Build</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    ESP32 Desktop Companion
                  </p>
                </div>
                <span className="font-mono text-[10px] text-neutral-500">Arduino IDE</span>
              </div>
              <div className="flex items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#08080A] px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-16 items-center justify-center gap-2.5 rounded-md border border-white/15 bg-black">
                    <span className="h-4 w-2.5 rounded-full bg-red-500" />
                    <span className="h-4 w-2.5 rounded-full bg-red-500" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white">OLED Interface</p>
                    <p className="text-[10px] text-neutral-500">Touch · Buzzer · Web Roadmap</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {project.schematic === 'ecommerce' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">Agency Delivery</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    Storefronts &amp; AR Menus
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-300 tabular-nums">
                  10 Clients
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-3">
                <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-3">
                  <p className="text-xs font-semibold text-white">E-Commerce</p>
                  <p className="mt-1 text-[10px] text-neutral-500">Local Retail Catalogs</p>
                </div>
                <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-3">
                  <p className="text-xs font-semibold text-white">Hospitality AR/QR</p>
                  <p className="mt-1 text-[10px] text-neutral-500">Menus &amp; Table Kiosks</p>
                </div>
              </div>
            </>
          )}

          {project.schematic === 'grid' && (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-red-400">IIT Bombay Finale</p>
                  <p className="mt-0.5 text-lg font-semibold tracking-tight text-white">
                    220 kV Line Simulation
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-300 tabular-nums">
                  7th / Top 10
                </span>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-[#08080A] px-4 py-3">
                <svg viewBox="0 0 280 34" className="h-auto w-full" aria-hidden="true">
                  <rect x="4" y="5" width="4" height="24" fill="#FFFFFF" />
                  <rect x="272" y="5" width="4" height="24" fill="#FFFFFF" />
                  <line x1="8" y1="11" x2="272" y2="11" stroke="#EF4444" strokeWidth="2" />
                  <line x1="8" y1="23" x2="272" y2="23" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <rect x="42" y="6" width="10" height="10" fill="#0C0C0E" stroke="#EF4444" strokeWidth="1.5" />
                  <rect x="228" y="6" width="10" height="10" fill="#0C0C0E" stroke="#EF4444" strokeWidth="1.5" />
                </svg>
                <p className="mt-1 font-mono text-[9.5px] text-neutral-500">
                  MATLAB Simulink · Repeat Vision · Selective Fault Isolation
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
