import { useEffect } from 'react';
import { X, ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const KIND_BADGE_CLASS: Record<ProjectItem['kind'], string> = {
  platform: 'border-[#FF6B85]/75 bg-[#C11235] text-white shadow-[0_4px_14px_rgba(0,0,0,0.45)]',
  project: 'border-white/35 bg-[#12141A] text-white shadow-[0_4px_14px_rgba(0,0,0,0.5)]',
  service: 'border-amber-300/75 bg-[#B45309] text-white shadow-[0_4px_14px_rgba(0,0,0,0.45)]',
  'client-service': 'border-fuchsia-300/75 bg-[#86198F] text-white shadow-[0_4px_14px_rgba(0,0,0,0.45)]',
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        className="animate-drawer-in flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#0E0E10] px-7 py-8 shadow-2xl sm:px-10 sm:py-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-[#DC143C] tabular-nums">
                {project.index}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${KIND_BADGE_CLASS[project.kind]}`}
              >
                {project.kindLabel}
              </span>
              <span className="text-xs text-neutral-500">{project.categoryLabel}</span>
            </div>
            <h3
              id="drawer-project-title"
              className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-neutral-400">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#08080A]">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            className="aspect-video w-full object-cover"
          />
        </div>

        <p className="mt-7 text-[15px] leading-relaxed text-neutral-300">
          {project.summary}
        </p>

        <div className="mt-8 border-t border-white/10 pt-6">
          <h4 className="text-xs font-semibold text-white">Key Capabilities</h4>
          <ul className="mt-4 divide-y divide-white/[0.06]">
            {project.highlights.map((item) => (
              <li key={item} className="py-3 text-sm leading-relaxed text-neutral-300">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-white/10 pt-6">
          <h4 className="text-xs font-semibold text-white">Workflow</h4>
          <ol className="mt-4 space-y-3">
            {project.workflow.map((step, i) => (
              <li key={step} className="flex items-baseline gap-3.5 text-sm text-neutral-300">
                <span className="font-mono text-xs text-red-400 tabular-nums">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#DC143C] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#b51031] whitespace-nowrap shrink-0"
              >
                <span>{project.liveLabel ?? 'Open live site'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap shrink-0"
              >
                <Github className="h-3.5 w-3.5" />
                <span>
                  {project.githubUrl === PROFILE.githubUrl ? 'GitHub' : 'GitHub Repo'}
                </span>
              </a>
            )}
          </div>
          <span className="text-xs text-neutral-500">{project.statusNote ?? project.stackLabel}</span>
        </div>
      </div>
    </div>
  );
}
