import { useEffect } from 'react';
import { X, ArrowUpRight, Github, Layers, Users, CheckCircle2 } from 'lucide-react';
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
        className="animate-drawer-in flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#0E0E10] px-6 py-7 shadow-2xl sm:px-9 sm:py-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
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
            </div>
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
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:bg-white hover:text-[#0A0A0A] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Preview Image */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#08080A]">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            className="aspect-video w-full object-cover"
          />
        </div>

        {/* 1. About */}
        <div className="mt-6">
          <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DC143C]">
            About
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-200">
            {project.summary}
          </p>
        </div>

        {/* 2. Tech Stack (Frontend, Backend, Database, Hosting) */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-[#DC143C]" />
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              Tech Stack
            </h4>
          </div>
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.techStack.map((group) => (
              <div
                key={group.layer}
                className="rounded-xl border border-white/[0.08] bg-[#141418] px-3.5 py-3"
              >
                <p className="text-[11px] font-semibold text-neutral-400">
                  {group.layer}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#0A0A0D] px-2 py-0.5 text-[11px] font-medium text-neutral-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Target Users */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-[#DC143C]" />
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              Target Users
            </h4>
          </div>
          <ul className="mt-3 space-y-2">
            {project.targetUsers.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC143C]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Key Capabilities */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#DC143C]" />
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              Key Capabilities
            </h4>
          </div>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/45" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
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
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap shrink-0"
            >
              <Github className="h-3.5 w-3.5" />
              <span>
                {project.githubUrl === PROFILE.githubUrl ? 'GitHub' : 'GitHub Repo'}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
