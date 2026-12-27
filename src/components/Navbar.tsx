import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#strengths', label: 'Strengths' },
  { href: '#milestones', label: 'Milestones' },
  { href: '#approach', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0A0A0A]/92">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 5 clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-xs font-medium text-neutral-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white transition-transform duration-200 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Crisp solid pure-white action matching reference */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden rounded-sm bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-neutral-200 whitespace-nowrap shrink-0 md:inline-flex"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center text-white md:hidden cursor-pointer"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0A0A0A] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-neutral-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-sm bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A]"
            >
              Get in touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
