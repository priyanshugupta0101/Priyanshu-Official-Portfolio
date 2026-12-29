import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Lenis from 'lenis';
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { IntroOverlay } from './components/IntroOverlay';
import { CustomCursor } from './components/CustomCursor';
import { HeroScene3D } from './components/HeroScene3D';
import { ShowcaseStage3D } from './components/ShowcaseStage3D';
import { ProjectCardVisual } from './components/ProjectCardVisual';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { GlobalLiquidStream } from './components/GlobalLiquidStream';
import { ToolsSection } from './components/ToolsSection';
import {
  ACHIEVEMENT,
  ASSETS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';

const HERO_FIRST = 'PRIYANSHU'.split('');
const HERO_LAST = 'GUPTA'.split('');

const SUMMARY_STATS = [
  { value: '10', label: 'Active Agency Clients' },
  { value: '7th', label: 'IIT Bombay Top 10 Finale' },
  { value: '25+', label: 'Books Sold to Students' },
  { value: '6', label: 'Shipped & Hardware Builds' },
];

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [hoveredChar, setHoveredChar] = useState<{
    char: string;
    x: number;
    y: number;
  } | null>(null);

  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showResume, setShowResume] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formHoney, setFormHoney] = useState('');
  const [formStatus, setFormStatus] = useState<
    'idle' | 'sending' | 'sent' | 'needs-activation' | 'error'
  >('idle');
  const [formError, setFormError] = useState('');
  const [formNotice, setFormNotice] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});
  const lastSentAtRef = useRef(0);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const flowScopeRef = useRef<HTMLDivElement | null>(null);
  const heroScrollRef = useRef(0);
  const activeSectionRef = useRef<string>('hero');
  const updateLiquidFlowsRef = useRef<(() => void) | null>(null);
  const globalStreamSyncRef = useRef<(() => number) | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const heroPortraitDeskRef = useRef<HTMLDivElement | null>(null);
  const heroPortraitMobRef = useRef<HTMLImageElement | null>(null);
  const heroHaloDeskRef = useRef<HTMLDivElement | null>(null);
  const heroHaloMobRef = useRef<HTMLDivElement | null>(null);
  const expCardRef = useRef<HTMLDivElement | null>(null);
  const expPortraitRef = useRef<HTMLImageElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  // Zero-re-render silky smooth scrolling, scroll-spy menu tabs & liquid flow spines
  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'skills',
      'tools',
      'credentials',
      'experience',
      'projects',
      'architecture',
      'contact',
    ] as const;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateLiquidFlows = () => {
      const vh = Math.max(window.innerHeight, 1);
      const tipClientY = globalStreamSyncRef.current
        ? globalStreamSyncRef.current()
        : vh * 0.68;
      const cards = document.querySelectorAll<HTMLElement>('[data-flow-card]');

      if (prefersReduced) {
        cards.forEach((card) => card.classList.add('is-reached'));
        return;
      }

      const docMax = Math.max(document.documentElement.scrollHeight - vh, 1);
      const atBottom = window.scrollY >= docMax - 24;
      const reachLine = Math.max(tipClientY + vh * 0.16, vh * 0.78);

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const isReached = card.classList.contains('is-reached');
        if (atBottom || rect.top <= reachLine || rect.bottom <= vh * 0.94) {
          if (!isReached) card.classList.add('is-reached');
        } else if (rect.top > vh * 0.96) {
          if (isReached) card.classList.remove('is-reached');
        }
      });
    };

    updateLiquidFlowsRef.current = updateLiquidFlows;

    const applyScrollEffects = (scroll: number) => {
      const vh = Math.max(window.innerHeight, 1);
      const heroProg = Math.min(Math.max(scroll / vh, 0), 1.2);
      heroScrollRef.current = Math.min(heroProg, 1);

      const docMax = Math.max(document.documentElement.scrollHeight - vh, 1);
      const pageProg = Math.min(Math.max(scroll / docMax, 0), 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pageProg.toFixed(4)})`;
      }
      if (heroPortraitDeskRef.current) {
        heroPortraitDeskRef.current.style.transform = `translate3d(0, ${(-heroProg * 210).toFixed(1)}px, 0) scale(${(1 + heroProg * 0.14).toFixed(3)})`;
      }
      if (heroHaloDeskRef.current) {
        heroHaloDeskRef.current.style.transform = `translate3d(0, ${(-heroProg * 90).toFixed(1)}px, 0)`;
      }
      if (heroPortraitMobRef.current) {
        heroPortraitMobRef.current.style.transform = `translate3d(0, ${(-heroProg * 150).toFixed(1)}px, 0) scale(${(1 + heroProg * 0.11).toFixed(3)})`;
      }
      if (heroHaloMobRef.current) {
        heroHaloMobRef.current.style.transform = `translate3d(0, ${(-heroProg * 65).toFixed(1)}px, 0)`;
      }
      if (expCardRef.current && expPortraitRef.current) {
        const rect = expCardRef.current.getBoundingClientRect();
        const prog = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        expPortraitRef.current.style.transform = `translate3d(0, ${((0.5 - prog) * 110).toFixed(1)}px, 0) scale(${(1.05 + prog * 0.09).toFixed(3)})`;
      }

      // Scroll-driven liquid timeline streams & card triggers
      updateLiquidFlows();

      // Active-section representation for Menu Tabs
      const probeY = vh * 0.36;
      let currentSection = 'hero';
      if (scroll + vh >= document.documentElement.scrollHeight - 28) {
        currentSection = 'contact';
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= probeY) {
            currentSection = id;
          }
        }
      }
      if (activeSectionRef.current !== currentSection) {
        activeSectionRef.current = currentSection;
        setActiveSection(currentSection);
      }
    };

    const onResize = () => updateLiquidFlows();
    window.addEventListener('resize', onResize, { passive: true });

    if (prefersReduced) {
      const onNativeScroll = () => applyScrollEffects(window.scrollY);
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      applyScrollEffects(window.scrollY);
      return () => {
        updateLiquidFlowsRef.current = null;
        window.removeEventListener('scroll', onNativeScroll);
        window.removeEventListener('resize', onResize);
      };
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      applyScrollEffects(scroll);
    });
    applyScrollEffects(window.scrollY);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -72, duration: 1.05 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      updateLiquidFlowsRef.current = null;
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('resize', onResize);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      updateLiquidFlowsRef.current?.();
    });
    return () => cancelAnimationFrame(id);
  }, [projectFilter]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (showIntro || selectedProject || showResume) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [showIntro, selectedProject, showResume]);

  // Smooth section reveals
  useEffect(() => {
    const els = document.querySelectorAll('.reveal-section');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLetterEnter = (e: React.MouseEvent<HTMLSpanElement>, char: string) => {
    const hero = heroSectionRef.current;
    if (!hero) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const hRect = hero.getBoundingClientRect();
    setHoveredChar({
      char,
      x: rect.left - hRect.left + rect.width / 2,
      y: rect.top - hRect.top + rect.height / 2,
    });
  };

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleResetForm = () => {
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormSubject('');
    setFormMessage('');
    setFormHoney('');
    setFormError('');
    setFormNotice('');
    setFieldErrors({});
    setFormStatus('idle');
  };

  const clearFieldError = (field: 'name' | 'email' | 'subject' | 'message') => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (formStatus === 'error') {
      setFormStatus('idle');
      setFormError('');
    }
  };

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formStatus === 'sending') return;

    // Silent honeypot drop for automated spam bots
    if (formHoney.trim().length > 0) {
      setFormStatus('sent');
      return;
    }

    const cleanName = formName.replace(/[\r\n]+/g, ' ').trim().slice(0, 100);
    const cleanEmail = formEmail.replace(/[\r\n]+/g, '').trim().slice(0, 150);
    const cleanPhone = formPhone.replace(/[\r\n]+/g, ' ').trim().slice(0, 30);
    const cleanSubject = formSubject.replace(/[\r\n]+/g, ' ').trim().slice(0, 150);
    const cleanMessage = formMessage.trim().slice(0, 3000);

    const nextErrors: {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    } = {};

    if (!cleanName) {
      nextErrors.name = 'Enter your name — name is required.';
    }
    if (!cleanEmail) {
      nextErrors.email = 'Enter your email — email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!cleanSubject) {
      nextErrors.subject = 'Enter a subject — subject is required.';
    }
    if (!cleanMessage) {
      nextErrors.message = 'Enter your message — message is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      const firstError =
        nextErrors.email ||
        nextErrors.name ||
        nextErrors.subject ||
        nextErrors.message ||
        'Please fill in all required fields.';
      setFormError(firstError);
      setFormStatus('error');
      return;
    }

    setFieldErrors({});

    if (Date.now() - lastSentAtRef.current < 10000) {
      setFormError('Please wait a few seconds before sending another message.');
      setFormStatus('error');
      return;
    }

    setFormStatus('sending');
    setFormError('');
    setFormNotice('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const formTarget = (
        import.meta.env.VITE_FORMSUBMIT_TARGET || PROFILE.email
      )
        .trim()
        .replace(/^https?:\/\/formsubmit\.co\/(?:ajax\/)?/i, '');

      const payload: Record<string, string> = {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone || 'Not provided',
        subject: cleanSubject,
        message: cleanMessage,
        _subject: `${cleanSubject} — from ${cleanName}`,
        _template: 'table',
        _captcha: 'false',
        _url: `${window.location.origin}${window.location.pathname}`,
        _replyto: cleanEmail,
        _honey: '',
      };

      const res = await fetch(`https://formsubmit.co/ajax/${formTarget}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      let data: { success?: boolean | string; message?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      const msg = String(data.message || '').trim();
      const lowerMsg = msg.toLowerCase();
      const isOk = res.ok && (data.success === true || data.success === 'true');

      if (isOk) {
        lastSentAtRef.current = Date.now();
        setFormStatus('sent');
      } else if (
        lowerMsg.includes('needs activation') ||
        lowerMsg.includes('activate form')
      ) {
        lastSentAtRef.current = Date.now();
        setFormNotice(msg);
        setFormStatus('needs-activation');
      } else {
        setFormError(
          msg || 'Could not deliver your message right now. Please try again in a moment.',
        );
        setFormStatus('error');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setFormError('The request timed out. Please check your connection and try again.');
      } else {
        setFormError('Unable to send your message right now. Please check your internet connection and try again.');
      }
      setFormStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#060607] text-[#F5F5F5]">
      {showIntro && (
        <IntroOverlay key={introKey} onComplete={handleIntroComplete} />
      )}
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setShowResume(true)}
      />

      {/* Whisper-thin Crimson Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[#DC143C] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      <div ref={flowScopeRef} className="relative overflow-x-clip">
        <GlobalLiquidStream
          mainRef={flowScopeRef}
          syncRef={globalStreamSyncRef}
          refreshKey={projectFilter}
        />
        <main>
        {/* ================================================================
            1. HERO — REFERENCE-MATCHED COMPOSITION (ahtesham-official.vercel.app)
               Crisp cutout portrait on dark obsidian + corner crimson studio glow
               Desktop: large visible left portrait + twin vertical letter columns
               Mobile: visible portrait behind centered single-line PRIYANSHU
        ================================================================ */}
        <section
          id="hero"
          ref={heroSectionRef}
          className="corner-red-gradient relative flex min-h-screen w-full items-center overflow-hidden"
        >
          {/* Live 3D crimson glass-block wall intensified to match studio boxes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.44]"
          >
            <HeroScene3D scrollRef={heroScrollRef} />
          </div>

          {/* Interactive giant crimson letter echo on hover */}
          {hoveredChar && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-[4] hidden -translate-x-1/2 -translate-y-1/2 select-none lg:flex"
              style={{ left: `${hoveredChar.x}px`, top: `${hoveredChar.y}px` }}
            >
              <span className="font-display text-[clamp(18rem,30vw,36rem)] font-extrabold leading-none text-[#DC143C]/14 transition-all duration-200">
                {hoveredChar.char}
              </span>
            </div>
          )}

          {/* MOBILE & TABLET LAYOUT (< lg): High-intensity portrait with upward scroll parallax */}
          <div className="relative flex min-h-screen w-full flex-col items-center justify-between pl-9 pr-9 pt-28 pb-12 sm:pl-16 sm:pr-16 lg:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] flex items-end justify-center overflow-hidden"
            >
              <div
                ref={heroHaloMobRef}
                className="pointer-events-none absolute inset-x-0 bottom-[10%] mx-auto h-[62%] w-[88%] rounded-full will-change-transform"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(220,20,60,0.48) 0%, rgba(140,12,32,0.22) 44%, transparent 74%)',
                }}
              />
              <img
                ref={heroPortraitMobRef}
                src={ASSETS.portrait}
                alt=""
                referrerPolicy="no-referrer"
                className="relative -mb-12 h-[94%] max-h-none w-auto min-w-[92%] max-w-none object-contain object-bottom opacity-[0.82] will-change-transform"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, #060607 0%, rgba(6,6,7,0.45) 26%, rgba(6,6,7,0.12) 56%, rgba(6,6,7,0.2) 100%)',
                }}
              />
            </div>

            <div className="relative z-10 w-full text-center">
              <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-200">
                INFORMATION TECHNOLOGY · MUMBAI
              </p>
            </div>

            <div className="relative z-10 my-auto flex w-full max-w-full flex-col items-center overflow-hidden px-1 text-center select-none">
              <h1 className="font-display flex w-full flex-col items-center font-extrabold leading-[0.95] tracking-[-0.03em]">
                <span className="whitespace-nowrap text-[clamp(1.75rem,8.8vw,4.8rem)] text-white">
                  PRIYANSHU
                </span>
                <span className="mt-1 whitespace-nowrap text-[clamp(2.25rem,11vw,5.6rem)] text-[#DC143C]">
                  GUPTA
                </span>
              </h1>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-100/90">
                Building scalable web platforms, interactive digital experiences, and thoughtful hardware systems.
              </p>
            </div>

            <div className="relative z-10 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#DC143C] px-5 py-3.5 text-xs font-bold tracking-[0.15em] text-white shadow-[0_0_28px_rgba(220,20,60,0.42)] transition-colors hover:bg-[#b51031] whitespace-nowrap"
              >
                <span>01. Explore Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#about"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/25 bg-black/65 px-5 py-3.5 text-xs font-bold tracking-[0.15em] text-neutral-100 transition-colors hover:border-[#DC143C]/65 hover:text-white whitespace-nowrap"
              >
                <span>02. About Me</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* DESKTOP LAYOUT (lg+): Full-intensity left portrait rising on scroll + twin vertical columns */}
          <div className="relative z-10 mx-auto hidden min-h-screen w-full max-w-[90rem] items-end justify-between pl-20 pr-20 lg:flex">
            {/* Left half: bold full-height portrait with crimson rim glow and silky upward scroll parallax */}
            <div className="relative flex h-screen w-[56%] items-end justify-center pt-12">
              <div
                ref={heroHaloDeskRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-[6%] mx-auto h-[72%] w-[86%] rounded-full will-change-transform"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(220,20,60,0.54) 0%, rgba(145,10,32,0.24) 44%, transparent 74%)',
                }}
              />
              <div
                ref={heroPortraitDeskRef}
                className="relative -mb-14 flex h-full w-full items-end justify-center will-change-transform"
              >
                <img
                  src={ASSETS.portrait}
                  alt="Priyanshu Ishwarchand Gupta"
                  referrerPolicy="no-referrer"
                  className="h-[96vh] max-h-none w-auto min-w-[74%] object-contain object-bottom opacity-100"
                />
              </div>
            </div>

            {/* Right half: Twin vertical interactive letter columns + clean actions below */}
            <div className="relative z-30 flex min-h-screen w-[44%] flex-col items-end justify-center gap-7 pt-20 pb-10 pr-2 xl:pr-6">
              <div
                className="flex items-center justify-end gap-8 select-none xl:gap-12"
                onMouseLeave={() => setHoveredChar(null)}
              >
                <div
                  aria-label="PRIYANSHU"
                  className="font-display flex flex-col items-center font-extrabold uppercase leading-[0.96] tracking-[0.06em] text-white"
                >
                  {HERO_FIRST.map((ch, i) => (
                    <span
                      key={`vf-${i}`}
                      onMouseEnter={(e) => handleLetterEnter(e, ch)}
                      className="cursor-pointer py-[1px] text-[clamp(2rem,3.6vw,3.6rem)] transition-all duration-200 hover:scale-125 hover:text-[#DC143C]"
                    >
                      {ch}
                    </span>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="h-64 w-[2px] rounded-full bg-gradient-to-b from-transparent via-[#DC143C] to-transparent xl:h-[22rem]"
                />

                <div
                  aria-label="GUPTA"
                  className="font-display flex flex-col items-center font-extrabold uppercase leading-[1.04] tracking-[0.06em] text-[#DC143C]"
                >
                  {HERO_LAST.map((ch, i) => (
                    <span
                      key={`vl-${i}`}
                      onMouseEnter={(e) => handleLetterEnter(e, ch)}
                      className="cursor-pointer py-[2px] text-[clamp(2.9rem,5.2vw,5rem)] transition-all duration-200 hover:scale-125 hover:text-white"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-end gap-3.5 text-right">
                <p className="font-mono text-[11px] tracking-[0.22em] text-neutral-200">
                  INFORMATION TECHNOLOGY · MUMBAI
                </p>
                <p className="max-w-xs text-xs leading-relaxed text-neutral-300">
                  Building scalable web platforms, interactive digital experiences, and thoughtful hardware systems.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC143C] px-5 py-3 text-xs font-bold tracking-[0.14em] text-white shadow-[0_0_28px_rgba(220,20,60,0.44)] transition-colors hover:bg-[#b51031] whitespace-nowrap"
                  >
                    <span>Explore Work</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-black/65 px-5 py-3 text-xs font-bold tracking-[0.14em] text-neutral-100 transition-colors hover:border-[#DC143C]/70 hover:text-white whitespace-nowrap"
                  >
                    <span>About Me</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle bottom obsidian blend melting hero floor cleanly into next section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-28"
            style={{
              background:
                'linear-gradient(to top, #08080A 0%, rgba(8,8,10,0.45) 48%, transparent 100%)',
            }}
          />
        </section>

        {/* ================================================================
            2. ABOUT / PROFESSIONAL SUMMARY
        ================================================================ */}
        <section
          id="about"
          className="border-t border-white/[0.07] bg-[#08080A] py-24 lg:py-28"
        >
          <div className="reveal-section relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                  Professional Summary
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-3 text-sm text-neutral-400">
                  Thakur College of Engineering and Technology, Mumbai
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setShowResume(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#060607] transition-colors hover:bg-neutral-200 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Interactive CV / PDF</span>
                  </button>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[16px] leading-[1.8] text-neutral-300">
                  {PROFILE.summary}
                </p>
                <p className="mt-5 text-[15px] leading-[1.8] text-neutral-400">
                  {PROFILE.builderApproach}
                </p>

                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
                  {SUMMARY_STATS.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-3xl font-bold text-white tabular-nums">
                        {s.value}
                      </p>
                      <p className="mt-1 text-xs text-neutral-400">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            3. TECHNICAL STACK & CAPABILITIES (Vertical Liquid Flow)
        ================================================================ */}
        <section
          id="skills"
          className="border-t border-white/[0.07] bg-[#060607] py-24 lg:py-28"
        >
          <div className="relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                  Technical Stack &amp; Capabilities
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Full Stack, AI &amp; Hardware
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                  Programming foundations, AI-assisted web architecture, digital product tooling,
                  and hands-on ESP32 microcontroller systems connected in one vertical build flow.
                </p>
              </div>

              {/* 3D Bottom-Up Perspective Flip-Rise Boxes synced to Main Pipeline */}
              <div className="flex flex-col gap-6 lg:col-span-8">
                {SKILL_GROUPS.map((group, idx) => (
                  <div
                    key={group.id}
                    data-flow-card
                    style={{ transitionDelay: `${idx * 60}ms` }}
                    className="flow-card-tilt group rounded-2xl border border-white/[0.08] bg-[#0F0F12] p-6 transition-colors duration-200 hover:border-[#DC143C]/50 sm:p-7"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {group.label}
                      </h3>
                      <span className="font-mono text-xs text-[#DC143C] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-neutral-300">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            3B. TOOLS — PHYSICS-DRIVEN DROP & INTERACTIVE STACK
        ================================================================ */}
        <ToolsSection />

        {/* ================================================================
            4. BACKGROUND & CREDENTIALS — EDUCATION & RECOGNITION
        ================================================================ */}
        <section
          id="credentials"
          className="border-t border-white/[0.07] bg-[#08080A] py-24 lg:py-28"
        >
          <div className="reveal-section relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                Background &amp; Credentials
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Education &amp; Recognition
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Education Column */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#0F0F12] p-7 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-3 border-b border-white/[0.08] pb-5">
                  <GraduationCap className="h-5 w-5 text-[#DC143C]" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Education
                  </h3>
                </div>

                <div className="divide-y divide-white/[0.07]">
                  {EDUCATION.map((edu) => (
                    <div key={edu.institution} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-base font-semibold text-white">
                          {edu.institution}
                        </h4>
                        <span className="font-mono text-xs text-[#DC143C] tabular-nums">
                          {edu.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-neutral-400">{edu.program}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* IIT Bombay Achievement Card */}
              <div className="crimson-card-backdrop flex flex-col justify-between rounded-2xl border border-[#DC143C]/35 p-7 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                    <Award className="h-5 w-5 text-[#DC143C]" />
                    <h3 className="font-display text-xl font-bold text-white">
                      National Finale Honor
                    </h3>
                  </div>

                  <p className="font-display mt-6 text-5xl font-extrabold tracking-tight text-white tabular-nums">
                    7th Place
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#FF6B85]">
                    Top 10 Teams · Grand Finale
                  </p>
                  <h4 className="mt-5 text-lg font-bold text-white">
                    {ACHIEVEMENT.event}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {ACHIEVEMENT.detail}
                  </p>
                </div>

                <p className="mt-8 border-t border-white/10 pt-4 font-mono text-xs text-neutral-300">
                  Nuclear Energy &amp; Smart Grids · 220 kV Protection
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. JOURNEY & LEADERSHIP — EXPERIENCE & IMPACT
        ================================================================ */}
        <section
          id="experience"
          className="border-t border-white/[0.07] bg-[#060607] py-24 lg:py-28"
        >
          <div className="relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                  Journey &amp; Leadership
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Experience &amp; Impact
                </h2>
              </div>
              <span className="font-mono text-xs text-neutral-400 tabular-nums">
                {EXPERIENCE.period}
              </span>
            </div>

            <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
              {/* Crimson-lit portrait accent card with scroll-linked vertical lift */}
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <div
                  ref={expCardRef}
                  className="crimson-glass-grid relative overflow-hidden rounded-2xl border border-[#DC143C]/35 pt-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%]"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 42%, rgba(220,20,60,0.55) 0%, rgba(120,10,28,0.22) 48%, transparent 78%)',
                    }}
                  />
                  <img
                    ref={expPortraitRef}
                    src={ASSETS.portrait}
                    alt="Priyanshu Gupta portrait"
                    referrerPolicy="no-referrer"
                    className="relative -mb-4 mx-auto block max-h-[420px] w-auto object-contain object-bottom opacity-100 will-change-transform"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-display text-2xl font-bold text-white">
                  {EXPERIENCE.role} — {EXPERIENCE.organization}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-300">
                  {EXPERIENCE.overview}
                </p>

                {/* 2x2 Lateral Sweep Cards synced directly to the continuous main pipeline */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {EXPERIENCE.tracks.map((track, idx) => (
                    <div
                      key={track.title}
                      data-flow-card
                      style={{ transitionDelay: `${(idx % 2) * 85}ms` }}
                      className="flow-card-sweep rounded-2xl border border-white/[0.08] bg-[#0F0F12] p-6 transition-colors hover:border-[#DC143C]/45"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold text-white">{track.title}</h4>
                        <span className="font-mono text-xs text-[#DC143C] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-neutral-400">{track.scope}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                        {track.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. FEATURED PROJECTS (crimson-framed cards + case study drawer)
        ================================================================ */}
        <section
          id="projects"
          className="border-t border-white/[0.07] bg-[#08080A] py-24 lg:py-28"
        >
          <div className="relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                  Featured Projects
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Web, Commerce &amp; Hardware
                </h2>
              </div>

              <div
                className="flex w-fit items-center gap-1 rounded-full border border-white/10 bg-[#101013] p-1"
                role="tablist"
                aria-label="Filter projects"
              >
                {(
                  [
                    { id: 'all', label: 'All Projects' },
                    { id: 'web', label: 'Web & Commerce' },
                    { id: 'hardware', label: 'Hardware & Sim' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab.id}
                    onClick={() => setProjectFilter(tab.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      projectFilter === tab.id
                        ? 'bg-[#DC143C] text-white'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Staggered Project Cards synced directly to the continuous main pipeline */}
            <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-12">
              {filteredProjects.map((project, idx) => {
                const isRightCol = idx % 2 === 1;
                return (
                  <div
                    key={project.id}
                    className={`relative ${isRightCol ? 'md:mt-16' : ''}`}
                  >
                    <article
                      data-flow-card
                      style={{ transitionDelay: `${(idx % 2) * 85}ms` }}
                      className={`group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0E12] p-5 transition-colors duration-200 hover:border-[#DC143C]/45 sm:p-6 ${
                        isRightCol ? 'flow-card-right' : 'flow-card-left'
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[11px] tabular-nums">
                          <span className="tracking-[0.14em] text-[#DC143C]">
                            {project.index} · {project.categoryLabel}
                          </span>
                          <span className="text-neutral-400">
                            {project.liveUrl ? 'Live on Vercel' : 'Case Study'}
                          </span>
                        </div>

                        <div
                          onClick={() => setSelectedProject(project)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedProject(project);
                            }
                          }}
                          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC143C]"
                        >
                          <ProjectCardVisual project={project} />
                        </div>

                        <div className="mt-5 flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#DC143C] sm:text-2xl">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="text-left cursor-pointer"
                              >
                                {project.title}
                              </button>
                            </h3>
                            <p className="mt-1 text-sm font-medium text-neutral-300">
                              {project.subtitle}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            aria-label={`Open details for ${project.title}`}
                            className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-[#DC143C] hover:bg-[#DC143C] hover:text-white cursor-pointer"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Full Project Description directly visible on card */}
                        <p className="mt-3.5 text-sm leading-relaxed text-neutral-300">
                          {project.summary}
                        </p>

                        <ul className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-3.5 text-xs text-neutral-400">
                          {project.highlights.slice(0, 2).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#DC143C]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-white/[0.08] pt-4">
                        <p className="font-mono text-[11px] text-neutral-500">
                          {project.stackLabel}
                        </p>

                        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                          {project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#DC143C] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(220,20,60,0.3)] transition-colors hover:bg-[#b51031] whitespace-nowrap"
                            >
                              <span>Visit Live ({project.liveUrl.replace('https://', '')})</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          ) : (
                            <span className="text-[11px] text-neutral-400">
                              {project.availabilityNote}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer whitespace-nowrap"
                          >
                            <span>Project Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            7. INTERACTIVE 3D ENGINEERING STAGE
        ================================================================ */}
        <section
          id="architecture"
          className="border-t border-white/[0.07] bg-[#060607] py-24 lg:py-28"
        >
          <div className="reveal-section relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                Interactive 3D Core
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Architecture in Motion
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm text-neutral-400">
                Drag to rotate the 3D core, click the orbital floor to spin the planets
                around the center, and select any of the four field planets to explore its
                projects.
              </p>
            </div>
            <ShowcaseStage3D onSelectProject={setSelectedProject} />
          </div>
        </section>

        {/* ================================================================
            8. GET IN TOUCH — DIRECT CHANNELS + CLEAN FORM
        ================================================================ */}
        <section
          id="contact"
          className="border-t border-white/[0.07] bg-[#08080A] py-24 lg:py-28"
        >
          <div className="reveal-section relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
                  Get In Touch
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Let&apos;s build together.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                  Available for websites, e-commerce storefronts, AR/QR hospitality menus,
                  hardware prototypes, and student/startup collaborations.
                </p>

                <div className="mt-9 space-y-4">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0F0F12] px-5 py-4">
                    <div className="min-w-0">
                      <p className="text-[11px] text-neutral-500">Direct Email</p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="mt-0.5 flex items-center gap-2 text-sm font-medium text-white hover:text-[#DC143C] break-all"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#DC143C]" />
                        <span>{PROFILE.email}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#DC143C]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0F0F12] px-5 py-4">
                    <p className="text-[11px] text-neutral-500">Phone Number</p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 flex items-center gap-2 font-mono text-sm text-white tabular-nums hover:text-[#DC143C]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#DC143C]" />
                      <span>{PROFILE.phone}</span>
                    </a>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0F0F12] px-5 py-4">
                    <p className="text-[11px] text-neutral-500">Location</p>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-white">
                      <MapPin className="h-4 w-4 shrink-0 text-[#DC143C]" />
                      <span>{PROFILE.location}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleFormSubmit}
                  noValidate
                  className="rounded-2xl border border-white/[0.08] bg-[#0F0F12] p-6 sm:p-8"
                >
                  {formStatus === 'sent' ? (
                    <div className="py-10 text-center" role="status" aria-live="polite">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#DC143C]/40 bg-[#DC143C]/12">
                        <CheckCircle2 className="h-7 w-7 text-[#DC143C]" />
                      </div>
                      <p className="font-display mt-5 text-2xl font-bold text-white">
                        Message Sent
                      </p>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-300">
                        Thank you, <span className="font-medium text-white">{formName.trim()}</span>. Your message has been delivered directly to Priyanshu&apos;s inbox.
                      </p>
                      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="rounded-full bg-[#DC143C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#b51031] cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : formStatus === 'needs-activation' ? (
                    <div className="py-10 text-center" role="status" aria-live="polite">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#DC143C]/40 bg-[#DC143C]/12">
                        <Mail className="h-6 w-6 text-[#DC143C]" />
                      </div>
                      <p className="font-display mt-5 text-2xl font-bold text-white">
                        Check Inbox to Activate
                      </p>
                      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-neutral-300">
                        {formNotice ||
                          `A one-time activation email has been sent to ${PROFILE.email}. Click Activate Form once in that email, and every message after will arrive automatically.`}
                      </p>
                      <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-neutral-400">
                        If you already activated once, share the random code/URL shown in that FormSubmit activation email so this form uses the permanent activated endpoint across preview and live links.
                      </p>
                      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={() => setFormStatus('idle')}
                          className="rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
                        >
                          Back to Form
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Hidden spam honeypot field */}
                      <input
                        type="text"
                        name="_honey"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formHoney}
                        onChange={(e) => setFormHoney(e.target.value)}
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                      />

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="c-name" className="block text-xs font-medium text-neutral-300">
                            Your Name
                          </label>
                          <input
                            id="c-name"
                            name="name"
                            type="text"
                            maxLength={100}
                            value={formName}
                            aria-invalid={Boolean(fieldErrors.name)}
                            onChange={(e) => {
                              setFormName(e.target.value);
                              clearFieldError('name');
                            }}
                            disabled={formStatus === 'sending'}
                            placeholder="Aarav Sharma"
                            className={`mt-2 w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#DC143C] focus:outline-none disabled:opacity-60 ${
                              fieldErrors.name
                                ? 'border-[#DC143C] bg-[#16060A]'
                                : 'border-white/10'
                            }`}
                          />
                        </div>
                        <div>
                          <label htmlFor="c-email" className="block text-xs font-medium text-neutral-300">
                            Your Email
                          </label>
                          <input
                            id="c-email"
                            name="email"
                            type="email"
                            maxLength={150}
                            value={formEmail}
                            aria-invalid={Boolean(fieldErrors.email)}
                            onChange={(e) => {
                              setFormEmail(e.target.value);
                              clearFieldError('email');
                            }}
                            disabled={formStatus === 'sending'}
                            placeholder="you@example.com"
                            className={`mt-2 w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#DC143C] focus:outline-none disabled:opacity-60 ${
                              fieldErrors.email
                                ? 'border-[#DC143C] bg-[#16060A]'
                                : 'border-white/10'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="c-phone" className="block text-xs font-medium text-neutral-300">
                            Contact Phone Number <span className="text-neutral-500">(optional)</span>
                          </label>
                          <input
                            id="c-phone"
                            name="phone"
                            type="tel"
                            maxLength={30}
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            disabled={formStatus === 'sending'}
                            placeholder="+91 98765 43210"
                            className="mt-2 w-full rounded-xl border border-white/10 bg-[#08080A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#DC143C] focus:outline-none disabled:opacity-60"
                          />
                        </div>
                        <div>
                          <label htmlFor="c-subject" className="block text-xs font-medium text-neutral-300">
                            Subject
                          </label>
                          <input
                            id="c-subject"
                            name="subject"
                            type="text"
                            maxLength={150}
                            value={formSubject}
                            aria-invalid={Boolean(fieldErrors.subject)}
                            onChange={(e) => {
                              setFormSubject(e.target.value);
                              clearFieldError('subject');
                            }}
                            disabled={formStatus === 'sending'}
                            placeholder="Website, AR/QR menu, or collaboration"
                            className={`mt-2 w-full rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#DC143C] focus:outline-none disabled:opacity-60 ${
                              fieldErrors.subject
                                ? 'border-[#DC143C] bg-[#16060A]'
                                : 'border-white/10'
                            }`}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="c-msg" className="block text-xs font-medium text-neutral-300">
                          Message
                        </label>
                        <textarea
                          id="c-msg"
                          name="message"
                          rows={5}
                          maxLength={3000}
                          value={formMessage}
                          aria-invalid={Boolean(fieldErrors.message)}
                          onChange={(e) => {
                            setFormMessage(e.target.value);
                            clearFieldError('message');
                          }}
                          disabled={formStatus === 'sending'}
                          placeholder="Share a quick overview of what you want to build."
                          className={`mt-2 w-full resize-y rounded-xl border bg-[#08080A] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#DC143C] focus:outline-none disabled:opacity-60 ${
                            fieldErrors.message
                              ? 'border-[#DC143C] bg-[#16060A]'
                              : 'border-white/10'
                          }`}
                        />
                      </div>

                      {formStatus === 'error' && formError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 rounded-xl border border-red-500/70 bg-red-950/50 px-4 py-3 text-xs font-medium leading-relaxed text-red-200"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={formStatus === 'sending'}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC143C] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-white transition-colors hover:bg-[#b51031] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto cursor-pointer"
                      >
                        {formStatus === 'sending' ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
        </main>

        {/* FOOTER */}
        <footer
          id="site-footer"
          className="overflow-hidden border-t border-white/[0.08] bg-[#050506] pt-14"
        >
          <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 pl-9 pr-9 pb-10 sm:flex-row sm:items-end sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
            <div>
              <p className="font-display text-lg font-bold tracking-wide text-white">
                {PROFILE.fullName}
              </p>
              <p className="mt-1.5 text-xs text-neutral-400">
                IT Engineering Student · Digital Services Agency Founder · {PROFILE.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="transition-colors hover:text-[#DC143C] cursor-pointer"
              >
                Replay intro
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                GitHub
              </a>
              <a
                href={ASSETS.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                Resume PDF
              </a>
              <a
                href="#hero"
                className="transition-colors hover:text-white"
              >
                Back to top
              </a>
            </div>
          </div>

          <div
            id="footer-marquee"
            className="relative w-full overflow-hidden border-t border-white/[0.06] py-5"
          >
            <div
              data-marquee-track
              aria-hidden="true"
              className="animate-marquee-rtl select-none items-center"
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center">
                  {[0, 1, 2].map((item) => (
                    <div key={`${dup}-${item}`} className="flex shrink-0 items-center">
                      <span className="font-display whitespace-nowrap px-6 text-[clamp(3.2rem,8.5vw,8.4rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-white sm:px-10">
                        PRIYANSHU GUPTA
                      </span>
                      <span
                        data-marquee-diamond
                        className="marquee-crystal relative z-10 flex h-4 w-4 shrink-0 rotate-45 items-center justify-center bg-[#DC143C] sm:h-5 sm:w-5"
                      >
                        <span className="marquee-crystal-dot h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)] sm:h-2 sm:w-2" />
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </footer>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={showResume} onClose={() => setShowResume(false)} />
    </div>
  );
}
