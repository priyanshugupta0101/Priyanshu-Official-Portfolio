import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT,
  ASSETS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [tab, setTab] = useState<'interactive' | 'pdf'>('interactive');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DC143C]/35 bg-[#0C0D10] shadow-[0_28px_80px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#111217] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#DC143C]">
              CURRICULUM VITAE · RESUME
            </p>
            <h2
              id="cv-modal-title"
              className="font-display mt-0.5 truncate text-lg font-bold text-white sm:text-xl"
            >
              {PROFILE.fullName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Interactive vs Original PDF switcher */}
            <div
              className="flex items-center gap-1 rounded-full border border-white/10 bg-[#07080A] p-1"
              role="tablist"
              aria-label="Resume view mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'interactive'}
                onClick={() => setTab('interactive')}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'interactive'
                    ? 'bg-[#DC143C] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Interactive CV
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'pdf'}
                onClick={() => setTab('pdf')}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'pdf'
                    ? 'bg-[#DC143C] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Original PDF
              </button>
            </div>

            <a
              href={ASSETS.resumePdf}
              download="Priyanshu_Ishwarchand_Gupta_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#060607] transition-colors hover:bg-neutral-200 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={ASSETS.resumePdf}
              target="_blank"
              rel="noreferrer"
              aria-label="Open PDF in new tab"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white whitespace-nowrap"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-neutral-300 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {tab === 'pdf' ? (
          <div className="flex flex-1 flex-col bg-[#08080A] p-4 sm:p-5">
            <div className="h-[68dvh] w-full overflow-hidden rounded-xl border border-white/10 bg-white">
              <iframe
                src={ASSETS.resumePdf}
                title="Priyanshu Ishwarchand Gupta Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
            {/* Contact Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#121318] p-4">
              <div className="space-y-1 text-xs text-neutral-300">
                <p className="font-semibold text-white">{PROFILE.role}</p>
                <p className="text-neutral-400">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[#DC143C]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#DC143C]">
                SUMMARY
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {PROFILE.summary}
              </p>
            </div>

            {/* Education & Achievement */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-[#111216] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <GraduationCap className="h-4 w-4 text-[#DC143C]" />
                  <span>Education</span>
                </div>
                <div className="mt-3 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.institution} className="border-t border-white/[0.06] pt-2.5 first:border-t-0 first:pt-0">
                      <p className="text-xs font-semibold text-white">{edu.institution}</p>
                      <p className="mt-0.5 text-[11px] text-neutral-400">
                        {edu.program} · <span className="text-[#ff738f]">{edu.status}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DC143C]/30 bg-[#14070B] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Award className="h-4 w-4 text-[#DC143C]" />
                  <span>{ACHIEVEMENT.event}</span>
                </div>
                <p className="font-display mt-2 text-xl font-bold text-white">
                  {ACHIEVEMENT.rank}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                  {ACHIEVEMENT.detail}
                </p>
              </div>
            </div>

            {/* Experience */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#DC143C]">
                  EXPERIENCE · {EXPERIENCE.role.toUpperCase()} ({EXPERIENCE.period})
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                {EXPERIENCE.overview}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {EXPERIENCE.tracks.map((track) => (
                  <div
                    key={track.title}
                    className="rounded-xl border border-white/[0.07] bg-[#111216] p-3.5"
                  >
                    <p className="text-xs font-bold text-white">{track.title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-neutral-400">
                      {track.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Projects with Live Links */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#DC143C]">
                PROJECTS ({PROJECTS.length})
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROJECTS.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#111216] p-3.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold text-white">{project.title}</p>
                        <span className="font-mono text-[10px] text-[#DC143C]">
                          {project.index}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-neutral-400">
                        {project.summary}
                      </p>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2.5 inline-flex w-fit items-center gap-1 text-[11px] font-semibold text-[#ff738f] hover:underline"
                      >
                        <span>{project.liveUrl.replace('https://', '')}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Snapshot */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#DC143C]">
                TECHNICAL STACK
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SKILL_GROUPS.map((g) => (
                  <div
                    key={g.id}
                    className="rounded-xl border border-white/[0.07] bg-[#111216] px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-white">{g.label}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-neutral-400">
                      {g.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Strip */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#111217] px-5 py-3 text-[11px] text-neutral-400 sm:px-7">
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-[#DC143C]" />
            <span>Priyanshu_Ishwarchand_Gupta_Resume.pdf</span>
          </span>
          <span className="hidden sm:inline">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
