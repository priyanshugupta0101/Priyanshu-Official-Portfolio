import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#architecture', label: 'Architecture' },
] as const;

interface NavbarProps {
  onSelectProject?: (project: ProjectItem) => void;
}

export function Navbar({ onSelectProject }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:px-6">
      <div className="flex h-16 w-full max-w-[1380px] items-center justify-between gap-6 rounded-2xl border border-[#DC143C]/25 bg-[rgba(9,9,11,0.88)] px-5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] sm:px-7">
        {/* Zone 1: Monogram + Wordmark */}
        <a
          href="#hero"
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <span className="font-display flex h-8 w-8 items-center justify-center rounded-full bg-[#DC143C] text-base font-extrabold text-black transition-transform duration-300 group-hover:scale-105">
            P
          </span>
          <span className="font-display text-base font-bold tracking-wide text-white transition-colors duration-200 group-hover:text-[#DC143C] sm:text-lg">
            PRIYANSHU
          </span>
        </a>

        {/* Zone 2: Clean single-line links with interactive Projects Menu Dropdown */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            if (link.href === '#projects') {
              return (
                <div key={link.href} className="group/proj relative py-2">
                  <a
                    href={link.href}
                    className="group relative inline-flex items-center gap-1 py-1 text-xs font-semibold tracking-wider text-white transition-colors hover:text-[#DC143C] whitespace-nowrap shrink-0"
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="h-3 w-3 text-[#DC143C] transition-transform duration-200 group-hover/proj:rotate-180" />
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#DC143C]" />
                  </a>

                  {/* Desktop Projects Menu Section Dropdown */}
                  <div className="pointer-events-none absolute top-full left-1/2 z-50 w-[440px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/proj:pointer-events-auto group-hover/proj:opacity-100 group-focus-within/proj:pointer-events-auto group-focus-within/proj:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-[#DC143C]/35 bg-[#0B0C10] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
                      <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[#DC143C]">
                          ALL PROJECTS ({PROJECTS.length})
                        </span>
                        <a
                          href="#projects"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-300 hover:text-white"
                        >
                          <span>View Section</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {PROJECTS.map((project) => (
                          <div
                            key={project.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#121318] px-3 py-2.5 transition-colors hover:border-[#DC143C]/45"
                          >
                            <a
                              href="#projects"
                              onClick={() => onSelectProject?.(project)}
                              className="min-w-0 flex-1"
                            >
                              <p className="flex items-center gap-2 text-xs font-semibold text-white truncate">
                                <span className="font-mono text-[10px] text-[#DC143C] tabular-nums">
                                  {project.index}
                                </span>
                                <span className="truncate">{project.title}</span>
                              </p>
                              <p className="mt-0.5 text-[11px] text-neutral-400 truncate">
                                {project.subtitle}
                              </p>
                            </a>

                            {project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DC143C] px-2.5 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#b51031] whitespace-nowrap"
                              >
                                <span>Live</span>
                                <ExternalLink className="h-2.5 w-2.5" />
                              </a>
                            ) : (
                              <a
                                href="#projects"
                                onClick={() => onSelectProject?.(project)}
                                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-neutral-300 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap"
                              >
                                <span>Details</span>
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-xs font-semibold tracking-wider text-neutral-300 transition-colors hover:text-[#DC143C] whitespace-nowrap shrink-0"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#DC143C] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 crimson-outlined action matching reference */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden rounded-full border border-[#DC143C] px-5 py-2 text-xs font-semibold tracking-wider text-[#DC143C] transition-colors duration-200 hover:bg-[#DC143C] hover:text-white whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#DC143C]/60 lg:hidden cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with Dedicated Projects Section */}
      {open && (
        <div className="fixed inset-x-4 top-[84px] z-40 mx-auto max-h-[calc(100dvh-100px)] max-w-md overflow-y-auto rounded-2xl border border-[#DC143C]/30 bg-[#0A0A0D] shadow-2xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-white/[0.07] px-6 py-3.5 text-xs font-semibold tracking-widest text-neutral-200 transition-colors hover:bg-[#DC143C]/10 hover:text-[#DC143C]"
              >
                <span className="font-mono text-[11px] text-[#DC143C] tabular-nums">
                  0{i + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}

            {/* Dedicated Projects Section inside Mobile Menu */}
            <div className="border-b border-white/[0.08] bg-[#0F1014] px-5 py-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#DC143C]">
                  PROJECTS IN MENU ({PROJECTS.length})
                </p>
                <a
                  href="#projects"
                  onClick={() => setOpen(false)}
                  className="text-[11px] font-medium text-neutral-300 underline underline-offset-4 hover:text-white"
                >
                  Jump to Grid
                </a>
              </div>

              <div className="space-y-2.5">
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-white/[0.08] bg-[#090A0D] p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href="#projects"
                        onClick={() => {
                          setOpen(false);
                          onSelectProject?.(project);
                        }}
                        className="min-w-0 flex-1"
                      >
                        <p className="text-xs font-bold text-white">
                          <span className="mr-1.5 font-mono text-[10px] text-[#DC143C]">
                            {project.index}
                          </span>
                          {project.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-400">
                          {project.summary}
                        </p>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#DC143C] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#b51031] whitespace-nowrap"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block w-full rounded-full bg-[#DC143C] py-3 text-center text-xs font-semibold tracking-wider text-white transition-colors hover:bg-[#b51031]"
              >
                Let&apos;s Talk
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
