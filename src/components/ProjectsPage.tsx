import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, FileText, Github } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectsPageProps {
  onBackHome: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
}

const KIND_BADGE_CLASS: Record<ProjectItem['kind'], string> = {
  platform: 'border-[#FF6B85]/75 bg-[#C11235] text-white shadow-[0_4px_14px_rgba(0,0,0,0.48)]',
  project: 'border-white/35 bg-[#12141A] text-white shadow-[0_4px_14px_rgba(0,0,0,0.52)]',
  service: 'border-amber-300/75 bg-[#B45309] text-white shadow-[0_4px_14px_rgba(0,0,0,0.48)]',
  'client-service': 'border-fuchsia-300/75 bg-[#86198F] text-white shadow-[0_4px_14px_rgba(0,0,0,0.48)]',
};

export function ProjectsPage({
  onBackHome,
  onSelectProject,
  onOpenResume,
}: ProjectsPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const platformCount = PROJECTS.filter((p) => p.kind === 'platform').length;
  const projectCount = PROJECTS.filter((p) => p.kind === 'project').length;
  const serviceCount = PROJECTS.filter(
    (p) => p.kind === 'service' || p.kind === 'client-service',
  ).length;

  return (
    <div className="min-h-screen bg-[#060607] text-[#F5F5F5]">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#060607]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0D12] px-4 py-2 text-xs font-semibold text-neutral-100 transition-colors hover:border-[#DC143C]/70 hover:text-white cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#DC143C]" />
            <span>Back to Home</span>
          </button>

          <p className="hidden font-display text-sm font-bold tracking-wide text-white sm:block">
            {PROFILE.shortName} · Projects
          </p>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#DC143C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b51031] cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Get CV</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:px-12">
        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
              Projects Archive
            </p>
            <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Projects, Platforms &amp; Services
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Everything built, launched, or operated for clients — spanning open web platforms,
              engineering projects, creative agency services, and hardware prototypes.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 shrink-0">
            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D12] px-4 py-3 text-center">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                {platformCount}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-400">Platforms</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D12] px-4 py-3 text-center">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                {projectCount}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-400">Projects</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#0D0D12] px-4 py-3 text-center">
              <p className="font-display text-2xl font-bold text-white tabular-nums">
                {serviceCount}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-400">Services</p>
            </div>
          </div>
        </div>

        {/* All 12 Project Preview Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0D12] transition-colors duration-200 hover:border-[#DC143C]/60"
            >
              {/* Real Studio Live-Preview Photo */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className="relative aspect-video w-full overflow-hidden bg-[#060608] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC143C]"
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} live preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D12]/80 via-transparent to-transparent"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide backdrop-blur-sm ${KIND_BADGE_CLASS[project.kind]}`}
                >
                  {project.kindLabel}
                </span>
              </div>

              {/* Card Details */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display truncate text-lg font-bold text-white transition-colors group-hover:text-[#ff4d6d]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-neutral-400">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-neutral-500 tabular-nums shrink-0 pt-1">
                      {project.index}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-neutral-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#DC143C] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#b51031] whitespace-nowrap"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap"
                      >
                        <Github className="h-3 w-3" />
                        <span>
                          {project.githubUrl === PROFILE.githubUrl ? 'GitHub' : 'Repo'}
                        </span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-neutral-300 transition-colors hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="border-t border-white/[0.08] bg-[#050506]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              IT Engineering Student · Digital Services Agency Founder · {PROFILE.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D0D12] px-4 py-2 text-xs font-semibold text-neutral-100 transition-colors hover:border-[#DC143C]/70 hover:text-white cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#DC143C]" />
            <span>Back to Home</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
