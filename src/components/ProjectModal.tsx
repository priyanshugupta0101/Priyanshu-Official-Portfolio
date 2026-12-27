import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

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
            <p className="flex items-center gap-2 font-mono text-xs text-red-400 tabular-nums">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.categoryLabel}</span>
            </p>
            <h3
              id="drawer-project-title"
              className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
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

        <div className="mt-6">
          <ProjectCardVisual project={project} />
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

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] transition-colors hover:bg-neutral-200 whitespace-nowrap shrink-0"
            >
              <span>{project.liveLabel ?? 'Open live project'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-neutral-500">{project.availabilityNote}</span>
          )}
          <span className="text-xs text-neutral-500">{project.stackLabel}</span>
        </div>
      </div>
    </div>
  );
}
