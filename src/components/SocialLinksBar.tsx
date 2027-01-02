import { Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface SocialLinksBarProps {
  variant?: 'icons' | 'cards';
  className?: string;
}

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.75.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.34 9.34 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: 'Chat on WhatsApp',
    href: PROFILE.whatsappUrl,
    external: true,
    accentClass: 'hover:border-[#25D366]/65 hover:text-[#25D366]',
    iconBgClass: 'bg-[#25D366]/14 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-[#04140A]',
    icon: WhatsAppIcon,
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    external: false,
    accentClass: 'hover:border-[#DC143C]/70 hover:text-[#ff6b85]',
    iconBgClass: 'bg-[#DC143C]/14 text-[#ff6b85] group-hover:bg-[#DC143C] group-hover:text-white',
    icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    handle: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/\s+/g, '')}`,
    external: false,
    accentClass: 'hover:border-sky-400/65 hover:text-sky-300',
    iconBgClass: 'bg-sky-500/14 text-sky-300 group-hover:bg-sky-400 group-hover:text-[#051018]',
    icon: Phone,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'priyanshugupta0101',
    href: PROFILE.githubUrl,
    external: true,
    accentClass: 'hover:border-white/50 hover:text-white',
    iconBgClass: 'bg-white/10 text-neutral-100 group-hover:bg-white group-hover:text-[#060607]',
    icon: GitHubIcon,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/priyanshugupta0101',
    href: PROFILE.linkedinUrl,
    external: true,
    accentClass: 'hover:border-[#0A66C2]/75 hover:text-[#5EA8F5]',
    iconBgClass: 'bg-[#0A66C2]/18 text-[#5EA8F5] group-hover:bg-[#0A66C2] group-hover:text-white',
    icon: LinkedInIcon,
  },
] as const;

export function SocialLinksBar({ variant = 'icons', className = '' }: SocialLinksBarProps) {
  if (variant === 'cards') {
    return (
      <div className={`grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 ${className}`}>
        {SOCIAL_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              aria-label={`${item.label}: ${item.handle}`}
              className={`group flex items-center gap-3 rounded-xl border border-white/[0.09] bg-[#0F0F12] px-3.5 py-3 text-neutral-200 transition-colors duration-200 ${item.accentClass}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${item.iconBgClass}`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-white">{item.label}</span>
                <span className="block truncate font-mono text-[10px] text-neutral-400">
                  {item.id === 'email'
                    ? 'Send mail'
                    : item.id === 'whatsapp'
                      ? 'Message'
                      : item.id === 'phone'
                        ? 'Call now'
                        : item.id === 'github'
                          ? 'View code'
                          : 'Connect'}
                </span>
              </span>
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            title={`${item.label} — ${item.handle}`}
            aria-label={`${item.label}: ${item.handle}`}
            className={`group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0D0D12] text-neutral-200 transition-all duration-200 hover:-translate-y-0.5 ${item.accentClass}`}
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
