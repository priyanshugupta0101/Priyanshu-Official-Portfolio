import { useEffect, useRef, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

type IntroPhase = 'reveal' | 'hold' | 'zoom' | 'done';

const LETTERS = 'PRIYANSHU'.split('');

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<IntroPhase>('reveal');
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });
  const heroLetterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const t1 = window.setTimeout(() => setPhase('hold'), 680);
    const t2 = window.setTimeout(() => {
      const el = heroLetterRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        setCenterOffset({
          x: window.innerWidth / 2 - cx,
          y: window.innerHeight / 2 - cy,
        });
      }
      setPhase('zoom');
    }, 1150);
    const t3 = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, 2020);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  const handleSkip = () => {
    document.body.style.overflow = '';
    setPhase('done');
    onComplete();
  };

  if (phase === 'done') return null;

  const isZoom = phase === 'zoom';

  return (
    <div
      aria-label="Intro animation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505] transition-opacity duration-700 ease-out ${
        isZoom ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle deep crimson center studio glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-700 ${
          isZoom ? 'scale-150 opacity-95' : 'scale-100 opacity-60'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(220, 20, 60, 0.42) 0%, rgba(120, 10, 28, 0.16) 36%, rgba(5, 5, 5, 0) 70%)',
        }}
      />

      {/* Full PRIYANSHU wordmark — exact viewport-centered zoom on the crimson P */}
      <div className="relative z-10 flex items-center justify-center px-6">
        <div
          className="font-display flex items-center text-[clamp(2.4rem,8.8vw,7.75rem)] font-extrabold leading-none tracking-[-0.04em] select-none"
          aria-label="PRIYANSHU"
        >
          {LETTERS.map((char, idx) => {
            const isHeroLetter = idx === 0;
            return (
              <span
                key={`${char}-${idx}`}
                ref={isHeroLetter ? heroLetterRef : undefined}
                className="inline-block will-change-transform"
                style={{
                  color: isHeroLetter ? '#DC143C' : '#FFFFFF',
                  opacity: isZoom
                    ? isHeroLetter
                      ? 1
                      : 0
                    : phase === 'reveal'
                      ? 0
                      : 1,
                  transform: isZoom
                    ? isHeroLetter
                      ? `translate3d(${centerOffset.x.toFixed(1)}px, ${centerOffset.y.toFixed(1)}px, 0) scale(38)`
                      : 'translate3d(26px, 0, 0) scale(0.92)'
                    : phase === 'hold'
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, 26px, 0) scale(0.96)',
                  transitionProperty: 'transform, opacity',
                  transitionDuration: isZoom
                    ? isHeroLetter
                      ? '840ms'
                      : '260ms'
                    : '500ms',
                  transitionDelay: isZoom ? '0ms' : `${idx * 40}ms`,
                  transitionTimingFunction: isZoom
                    ? 'cubic-bezier(0.7, 0, 0.2, 1)'
                    : 'cubic-bezier(0.22, 1, 0.36, 1)',
                  animation:
                    phase === 'reveal'
                      ? `intro-letter-rise 560ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 40}ms forwards`
                      : undefined,
                  transformOrigin: 'center center',
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>

      {/* Quiet secondary caption */}
      <p
        className={`relative z-10 mt-6 font-mono text-[11px] tracking-[0.3em] text-neutral-400 transition-opacity duration-300 ${
          phase === 'hold' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        MUMBAI · PORTFOLIO
      </p>

      {/* Bottom progress hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
      >
        <div
          className="h-full origin-left bg-[#DC143C] transition-transform ease-out"
          style={{
            transform: isZoom ? 'scaleX(1)' : phase === 'hold' ? 'scaleX(0.76)' : 'scaleX(0.14)',
            transitionDuration: phase === 'reveal' ? '640ms' : phase === 'hold' ? '450ms' : '600ms',
          }}
        />
      </div>

      {/* Quiet skip affordance */}
      <button
        type="button"
        onClick={handleSkip}
        className={`fixed bottom-6 right-6 z-20 text-[11px] font-medium text-neutral-400 transition-opacity hover:text-white cursor-pointer ${
          isZoom ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Skip intro
      </button>
    </div>
  );
}
