import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  Layers,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { IntroOverlay } from './components/IntroOverlay';
import { CustomCursor } from './components/CustomCursor';
import { HeroScene3D } from './components/HeroScene3D';
import { DotGlobeCanvas } from './components/DotGlobeCanvas';
import { ShowcaseStage3D } from './components/ShowcaseStage3D';
import { ProjectCardVisual } from './components/ProjectCardVisual';
import { ProjectModal } from './components/ProjectModal';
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

const STACK_STRIP = [
  'C / C++',
  'Java',
  'JavaScript',
  'Python',
  'Supabase',
  'Vercel',
  'Arduino IDE',
  'ESP32',
  'MATLAB',
];

const IMPACT_STRIP = [
  { metric: '10 Clients', title: 'Digital Services Agency', sub: 'Web, e-commerce & AR/QR menus' },
  { metric: '7th / Top 10', title: 'IIT Bombay Atomic Hackathon', sub: '220 kV smart-grid protection' },
  { metric: '25+ Students', title: 'Exam Book Store', sub: 'Live Vercel storefront in Mumbai' },
  { metric: '6 Builds', title: 'Web, Commerce & Hardware', sub: 'Shipped platforms & ESP32 concept' },
];

export default function App() {
  const [introKey, setIntroKey] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [heroScroll, setHeroScroll] = useState(0);
  const [pageScroll, setPageScroll] = useState(0);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [ctaMessage, setCtaMessage] = useState('');
  const [ctaReady, setCtaReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = () => {
    window.scrollTo(0, 0);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  // Silky inertial Lenis scrolling (automatically skipped for reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    const updateProgress = (y: number) => {
      const heroMax = Math.max(window.innerHeight, 1);
      setHeroScroll(Math.min(Math.max(y / heroMax, 0), 1));
      const docMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setPageScroll(Math.min(Math.max(y / docMax, 0), 1));
    };

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      updateProgress(scroll);
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Smooth anchor navigation via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -56, duration: 1.05 });
      }
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scrolling while drawer or intro overlay is active
  useEffect(() => {
    if (!lenisRef.current) return;
    if (showIntro || selectedProject) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [showIntro, selectedProject]);

  // Fallback native scroll tracking under reduced motion
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const y = window.scrollY;
      setHeroScroll(Math.min(Math.max(y / Math.max(window.innerHeight, 1), 0), 1));
      setPageScroll(
        Math.min(
          Math.max(y / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1), 0),
          1,
        ),
      );
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      { threshold: 0.1 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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

  const handleCtaSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ctaMessage.trim()) return;
    setCtaReady(true);
  };

  const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Project Inquiry from Portfolio',
  )}&body=${encodeURIComponent(ctaMessage)}`;

  return (
    <div id="top" className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
      {showIntro && (
        <IntroOverlay key={introKey} onComplete={handleIntroComplete} />
      )}
      <CustomCursor />
      <Navbar />

      {/* Silky Crimson Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-16 z-30 h-[2px] w-full origin-left bg-[#DC143C] will-change-transform"
        style={{ transform: `scaleX(${pageScroll})` }}
      />

      <main>
        {/* 1. DRAMATIC HERO WITH INTERACTIVE 3D CRIMSON GLASS-BLOCK WALL */}
        <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0A0A0A]">
          {/* Base crimson backlit studio gradient */}
          <div
            aria-hidden="true"
            className="crimson-glass-grid pointer-events-none absolute inset-0"
          />

          {/* Live Interactive Three.js 3D Glass-Block Tile Wall */}
          <div className="pointer-events-none absolute inset-0 z-[1] opacity-90">
            <HeroScene3D scrollProgress={heroScroll} />
          </div>

          {/* Left & Bottom Obsidian Readability Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2]"
            style={{
              background:
                'linear-gradient(90deg, #0A0A0A 0%, rgba(10,10,10,0.88) 34%, rgba(10,10,10,0.28) 65%, rgba(10,10,10,0.18) 100%), linear-gradient(180deg, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0) 68%, #0A0A0A 100%)',
            }}
          />

          <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1280px] grid-cols-1 items-end px-6 pt-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-20">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center pb-12 lg:col-span-6 lg:self-center lg:pb-24">
              <p className="text-xs font-medium text-neutral-400">
                {PROFILE.location}
                <span className="mx-2 text-red-500" aria-hidden="true">·</span>
                TCET Mumbai
              </p>

              <h1 className="font-display mt-5 text-[clamp(2.45rem,4.9vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Engineering digital products for ambitious brands
              </h1>

              <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-neutral-400">
                I&apos;m Priyanshu Ishwarchand Gupta — IT Engineering student, founder of a
                digital-services agency serving 10 clients, and IIT Bombay Atomic
                Hackathon Top 10 finalist building across web, AR/QR, and ESP32 hardware.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="rounded-sm bg-white px-6 py-3 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-neutral-200 whitespace-nowrap shrink-0"
                >
                  Explore work
                </a>
                <a
                  href={ASSETS.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/20 bg-black/40 px-5 py-3 text-xs font-medium text-white transition-colors hover:border-white/45 hover:bg-black/70 whitespace-nowrap shrink-0"
                >
                  <span>Download Resume</span>
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Grounded Executive Cutout Portrait */}
            <div className="relative flex items-end justify-center lg:col-span-6 lg:justify-end">
              <div
                className="relative flex w-full max-w-[450px] items-end justify-center will-change-transform"
                style={{
                  transform: `translate3d(0, ${(heroScroll * -26).toFixed(1)}px, 0)`,
                }}
              >
                <img
                  src={ASSETS.portrait}
                  alt="Priyanshu Ishwarchand Gupta studio portrait"
                  referrerPolicy="no-referrer"
                  className="block max-h-[470px] w-auto object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:max-h-[560px] lg:max-h-[640px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. MONOCHROME TECHNOLOGY & PLATFORM STRIP */}
        <section
          aria-label="Core technologies"
          className="border-b border-white/[0.06] bg-[#0A0A0A] py-8"
        >
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 lg:px-10">
            {STACK_STRIP.map((tech) => (
              <span
                key={tech}
                className="text-sm font-semibold tracking-tight text-neutral-500 transition-colors hover:text-neutral-200 whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 3. FEATURED SOLUTIONS & PROJECTS — STAGGERED 2-COLUMN MASONRY */}
        <section
          id="projects"
          className="reveal-section mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-red-400">Selected Work</p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Featured Solutions &amp; Projects
              </h2>
            </div>

            {/* Clean interactive category filter */}
            <div
              className="flex w-fit items-center gap-1 rounded-sm border border-white/10 bg-[#121212] p-1"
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
                  className={`rounded-[2px] px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === tab.id
                      ? 'bg-white text-[#0A0A0A]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`group flex flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500 ${
                  idx % 2 === 1 ? 'md:mt-16' : ''
                }`}
              >
                <ProjectCardVisual project={project} />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-red-400">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      {project.subtitle}
                    </p>
                  </div>
                  <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-neutral-400 transition-colors group-hover:border-white/35 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <p className="mt-3 text-xs text-neutral-500">
                  <span className="font-mono text-neutral-300">{project.categoryLabel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{project.stackLabel}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. WHY BUILD WITH ME — 2x2 DARK CRIMSON BENTO GRID WITH DOT GLOBE */}
        <section
          id="strengths"
          className="reveal-section mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24"
        >
          <div className="max-w-xl">
            <p className="font-mono text-xs text-red-400">Engineering Principles</p>
            <h2 className="mt-2 text-3xl font-bold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              Why Partner With Me on Your Next Build?
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Card 1: Reliable Delivery */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-red-600/20 blur-3xl"
              />
              <div className="relative flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/35 bg-red-950/50 text-red-400">
                  <Code2 className="h-5 w-5" />
                </div>
                <div className="grid grid-cols-3 gap-2 opacity-60">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className="h-3.5 w-3.5 rounded-[4px] border border-white/10 bg-white/[0.04]"
                    />
                  ))}
                </div>
              </div>
              <div className="relative mt-10">
                <h3 className="text-lg font-bold text-white">
                  Production-Minded Delivery
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                  Managing client requirements, communication, and end-to-end delivery
                  across 10 active businesses — websites, storefronts, and QR/AR menus.
                </p>
              </div>
            </div>

            {/* Card 2: Wave / Performance & Prototyping Speed */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-36 opacity-90"
              >
                <svg
                  viewBox="0 0 600 120"
                  preserveAspectRatio="none"
                  className="animate-wave-drift h-full w-[112%]"
                  aria-hidden="true"
                >
                  <path
                    d="M0,78 C60,78 85,22 145,56 C205,90 235,14 300,58 C365,102 395,30 460,54 C525,78 555,24 600,66"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2.2"
                    strokeOpacity="0.85"
                  />
                  <path
                    d="M0,86 C75,40 120,104 195,62 C270,20 315,96 390,52 C465,8 525,84 600,48"
                    fill="none"
                    stroke="#7F1D1D"
                    strokeWidth="1.4"
                    strokeOpacity="0.7"
                  />
                </svg>
              </div>
              <div className="relative mt-auto pt-16">
                <h3 className="text-lg font-bold text-white">
                  Fast AI-Assisted Prototyping
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                  Breaking ideas into clear features, guiding modern AI tooling,
                  reviewing generated code, debugging, and iterating to working builds.
                </p>
              </div>
            </div>

            {/* Card 3: Full Stack & Hardware Range */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 top-6 flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-neutral-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-red-500/40 bg-red-950/50 text-red-400 shadow-[0_0_32px_rgba(220,38,38,0.28)]">
                  <Cpu className="h-6 w-6" />
                </div>
              </div>
              <div className="relative mt-auto pt-16">
                <h3 className="text-lg font-bold text-white">
                  Software Meets Hardware
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                  Comfortable moving from Vercel web apps and Supabase backends to
                  ESP32 microcontrollers, OLED displays, and MATLAB Simulink models.
                </p>
              </div>
            </div>

            {/* Card 4: Glowing Crimson Dot-Matrix 3D Globe */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <DotGlobeCanvas />
              </div>
              <div className="relative z-10 max-w-sm">
                <h3 className="text-lg font-bold text-white">
                  Built for Real-World Impact
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Ranked 7th (Top 10) at the IIT Bombay Atomic Hackathon finale on
                  220 kV transmission-line selective fault protection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PROFESSIONAL MILESTONES & IMPACT — CRIMSON PORTRAIT + TIMELINE */}
        <section
          id="milestones"
          className="reveal-section mx-auto max-w-[1280px] px-6 py-24 lg:px-10 lg:py-28"
        >
          <div className="text-center">
            <p className="font-mono text-xs text-red-400">Experience &amp; Education</p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              Professional milestones &amp; impact
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Crimson Backlit Grid Portrait Frame */}
            <div className="lg:col-span-5">
              <div className="crimson-glass-grid relative mx-auto flex max-w-[400px] items-end justify-center overflow-hidden rounded-2xl border border-red-500/25 pt-10 shadow-[0_24px_80px_-20px_rgba(185,28,28,0.45)]">
                <img
                  src={ASSETS.portrait}
                  alt="Priyanshu Ishwarchand Gupta founder portrait"
                  referrerPolicy="no-referrer"
                  className="relative z-10 block max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>

            {/* Clean Vertical Timeline */}
            <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] lg:col-span-7">
              <div className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    {EXPERIENCE.role} · {EXPERIENCE.organization}
                  </h3>
                  <span className="font-mono text-xs text-red-400 tabular-nums">
                    {EXPERIENCE.period}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {EXPERIENCE.overview}
                </p>
                <div className="mt-4 grid grid-cols-1 gap-2 text-xs text-neutral-300 sm:grid-cols-2">
                  {EXPERIENCE.tracks.map((t) => (
                    <p key={t.title}>
                      <span className="font-semibold text-white">{t.title}</span>
                      <span className="mx-1.5 text-neutral-600">·</span>
                      <span className="text-neutral-400">{t.scope}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    {ACHIEVEMENT.event}
                  </h3>
                  <span className="font-mono text-xs text-red-400 tabular-nums">
                    {ACHIEVEMENT.rank}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {ACHIEVEMENT.detail}
                </p>
              </div>

              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">
                      {edu.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-neutral-400">{edu.program}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. WIDE CINEMATIC INTERACTIVE 3D ENGINEERING STAGE */}
        <section
          id="approach"
          className="reveal-section mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24"
        >
          <div className="mb-10 text-center">
            <p className="font-mono text-xs text-red-400">Interactive 3D Stage</p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
              My engineering architecture in motion
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              Drag to orbit the 3D core and switch between product philosophy, ESP32 hardware, and the 220 kV grid model.
            </p>
          </div>

          <ShowcaseStage3D />
        </section>

        {/* 7. VERIFIED IMPACT HIGHLIGHTS & TOOLKIT */}
        <section className="reveal-section mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-red-400">Verified Track Record</p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white">
                Key Outcomes &amp; Capabilities
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STRIP.map((card) => (
              <div
                key={card.title}
                className="flex min-h-[168px] flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#121214] p-6"
              >
                <p className="text-2xl font-bold tracking-tight text-white tabular-nums">
                  {card.metric}
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-white">{card.title}</p>
                  <p className="mt-1 text-xs text-neutral-400">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Clean Skills Directory */}
          <div className="mt-16 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:gap-8"
              >
                <h3 className="text-sm font-semibold text-white md:col-span-3">
                  {group.label}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400 md:col-span-9">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. DRAMATIC CRIMSON CTA BANNER */}
        <section
          id="contact"
          className="reveal-section mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24"
        >
          <div className="crimson-cta-banner overflow-hidden rounded-3xl border border-red-500/25 px-6 py-16 text-center sm:px-12 sm:py-20">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Let&apos;s build something impactful.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-300">
              Available for websites, e-commerce storefronts, AR/QR hospitality menus,
              and rapid hardware or web prototypes.
            </p>

            <form
              onSubmit={handleCtaSubmit}
              className="mx-auto mt-9 flex max-w-lg flex-col gap-2 rounded-lg border border-white/15 bg-white p-1.5 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                value={ctaMessage}
                onChange={(e) => {
                  setCtaMessage(e.target.value);
                  setCtaReady(false);
                }}
                placeholder="Briefly describe your project or idea..."
                className="flex-1 bg-transparent px-3 py-2 text-sm text-[#0A0A0A] placeholder:text-neutral-500 focus:outline-none"
                aria-label="Project inquiry message"
              />
              <button
                type="submit"
                className="rounded-md bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Prepare email
              </button>
            </form>

            {ctaReady && (
              <div className="mt-4">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-red-200"
                >
                  <span>Open ready draft in your email app</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-neutral-300">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-red-400" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                    <Copy className="h-3 w-3 opacity-70" />
                  </>
                )}
              </button>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-mono tabular-nums transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* 9. EXECUTIVE FOOTER + MONUMENTAL WORDMARK */}
      <footer className="overflow-hidden border-t border-white/[0.07] bg-[#0A0A0A] pt-14">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 pb-10 sm:flex-row sm:items-end lg:px-10">
          <div>
            <p className="text-xl font-bold tracking-tight text-white">
              {PROFILE.shortName}
            </p>
            <p className="mt-1.5 text-xs text-neutral-500">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="transition-colors hover:text-white cursor-pointer"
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
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
            <a href="#top" className="transition-colors hover:text-white">
              Back to top
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-4 pb-2">
          <p
            aria-hidden="true"
            className="font-display select-none text-center text-[clamp(2.5rem,9.4vw,9.4rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-white"
          >
            PRIYANSHU GUPTA
          </p>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
