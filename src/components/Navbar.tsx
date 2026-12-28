import { useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';

const MENU_ITEMS = [
  { id: 'hero', href: '#hero', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'skills', href: '#skills', label: 'Skills' },
  { id: 'tools', href: '#tools', label: 'Tools' },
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
  tools: 'Tools',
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-5">
      {/* Left: Interactive Dynamic Menu Button + Compact Popover */}
      <div ref={menuWrapRef} className="pointer-events-auto relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={`Menu (${currentLabel})`}
          aria-expanded={open}
          aria-haspopup="menu"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wider shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
            open || isSectionActive
              ? 'border-[#DC143C]/70 bg-[#14070B] text-white shadow-[0_10px_30px_rgba(220,20,60,0.28)]'
              : 'border-white/15 bg-[#0A0A0D] text-neutral-100 hover:border-[#DC143C]/65'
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

        {/* Compact Popover Menu anchored left */}
        {open && (
          <div
            role="menu"
            aria-label="Section menu"
            className="animate-fade-in absolute top-full left-0 z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-[#DC143C]/35 bg-[#0A0A0D] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.92)]"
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

      {/* Right: Interactive Get CV Button */}
      <button
        type="button"
        onClick={() => {
          setOpen(false);
          onOpenResume?.();
        }}
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#DC143C] px-4 py-2.5 text-xs font-semibold tracking-wider text-white shadow-[0_10px_28px_rgba(220,20,60,0.4)] transition-colors duration-200 hover:bg-[#b51031] cursor-pointer whitespace-nowrap shrink-0"
      >
        <FileText className="h-3.5 w-3.5" />
        <span>Get CV</span>
      </button>
    </header>
  );
}
