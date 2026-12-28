import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'hero', href: '#hero', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'credentials', href: '#credentials', label: 'Education' },
  { id: 'experience', href: '#experience', label: 'Experience' },
  { id: 'projects', href: '#projects', label: 'Projects' },
  { id: 'architecture', href: '#architecture', label: 'Architecture' },
  { id: 'contact', href: '#contact', label: 'Contact' },
] as const;

const SECTION_LABELS: Record<string, string> = {
  hero: 'Menu',
  about: 'About',
  skills: 'Skills',
  credentials: 'Education',
  experience: 'Experience',
  projects: 'Projects',
  architecture: 'Architecture',
  contact: 'Contact',
};

interface NavbarProps {
  activeSection?: string;
  onOpenResume?: () => void;
}

export function Navbar({ activeSection = 'hero', onOpenResume }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement | null>(null);

  const currentLabel = SECTION_LABELS[activeSection] ?? 'Menu';
  const isSectionActive = activeSection !== 'hero';

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 sm:px-6">
      <div className="flex h-16 w-full max-w-[1380px] items-center justify-between gap-4 rounded-2xl border border-[#DC143C]/25 bg-[rgba(9,9,11,0.92)] px-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)] sm:px-7">
        {/* Zone 1: Brand Monogram + Wordmark */}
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

        {/* Zone 2: Dynamic Section Menu Trigger + Get CV */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Dynamic Menu Option (Label tracks active scroll section + opens compact menu) */}
          <div ref={menuWrapRef} className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={`Menu (${currentLabel})`}
              aria-expanded={open}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 sm:px-4 ${
                open || isSectionActive
                  ? 'border-[#DC143C]/65 bg-[#DC143C]/15 text-white shadow-[0_0_20px_rgba(220,20,60,0.22)]'
                  : 'border-white/15 bg-white/[0.04] text-neutral-100 hover:border-[#DC143C]/60'
              }`}
            >
              {open ? (
                <X className="h-3.5 w-3.5 text-[#DC143C]" />
              ) : (
                <Menu className="h-3.5 w-3.5 text-[#DC143C]" />
              )}
              <span>{currentLabel}</span>
              <ChevronDown
                className={`h-3 w-3 text-neutral-400 transition-transform duration-200 ${
                  open ? 'rotate-180 text-white' : ''
                }`}
              />
            </button>

            {/* Compact Popover Menu */}
            {open && (
              <div
                role="menu"
                aria-label="Section menu"
                className="animate-fade-in absolute top-full right-0 z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-[#DC143C]/35 bg-[#0A0A0D] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.92)]"
              >
                <div className="px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-neutral-500">
                  NAVIGATE SECTIONS
                </div>
                <nav className="flex flex-col gap-0.5">
                  {MENU_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold tracking-wide transition-colors ${
                          isActive
                            ? 'bg-[#DC143C] text-white'
                            : 'text-neutral-300 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-[10px] tabular-nums ${
                              isActive ? 'text-white/85' : 'text-[#DC143C]'
                            }`}
                          >
                            0{idx}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="font-mono text-[9px] tracking-wider text-white/90">
                            NOW
                          </span>
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>
            )}
          </div>

          {/* Interactive Get CV Option */}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenResume?.();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#DC143C] px-4 py-2 text-xs font-semibold tracking-wider text-white shadow-[0_0_22px_rgba(220,20,60,0.35)] transition-colors duration-200 hover:bg-[#b51031] cursor-pointer whitespace-nowrap shrink-0"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Get CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
