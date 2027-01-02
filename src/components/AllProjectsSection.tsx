import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface AllProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

const KIND_BADGE_CLASS: Record<ProjectItem['kind'], string> = {
  platform: 'border-[#DC143C]/65 bg-[#DC143C]/18 text-[#ff8fa3]',
  project: 'border-white/20 bg-white/[0.06] text-neutral-200',
  service: 'border-amber-400/45 bg-amber-500/12 text-amber-200',
  'client-service': 'border-rose-400/50 bg-rose-500/14 text-rose-200',
};

export function AllProjectsSection({
  onSelectProject,
  onClose,
}: AllProjectsSectionProps) {
  return (
    <section
      id="all-projects"
      aria-labelledby="all-projects-heading"
      className="border-t border-white/[0.07] bg-[#07070A] py-20 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#DC143C]">
              All Work · {PROJECTS.length}
            </p>
            <h2
              id="all-projects-heading"
              className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Projects, Platforms &amp; Services
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-[#0E0E12] px-4 py-2 text-xs font-medium text-neutral-300 transition-colors hover:border-[#DC143C]/70 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" />
            <span>Hide list</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0D12] transition-colors duration-200 hover:border-[#DC143C]/55"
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

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-lg font-bold text-white transition-colors group-hover:text-[#ff4d6d]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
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
                        rel="noreferrer"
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
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap"
                      >
                        <Github className="h-3 w-3" />
                        <span>GitHub</span>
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
      </div>
    </section>
  );
}
