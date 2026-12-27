import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
] as const;

export function Navbar() {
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

        {/* Zone 2: 5 clean single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs font-semibold tracking-wider text-neutral-300 transition-colors hover:text-[#DC143C] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#DC143C] transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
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

      {/* Mobile Dropdown */}
      {open && (
        <div className="fixed inset-x-4 top-[84px] z-40 mx-auto max-w-sm overflow-hidden rounded-2xl border border-[#DC143C]/30 bg-[#0A0A0D] shadow-2xl lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b border-white/[0.07] px-6 py-4 text-xs font-semibold tracking-widest text-neutral-200 transition-colors hover:bg-[#DC143C]/10 hover:text-[#DC143C]"
              >
                <span className="font-mono text-[11px] text-[#DC143C] tabular-nums">
                  0{i + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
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
