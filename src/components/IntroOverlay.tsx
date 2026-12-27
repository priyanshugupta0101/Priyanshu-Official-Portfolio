import { useEffect, useRef, useState } from 'react';

interface IntroOverlayProps {
  onComplete: () => void;
}

type IntroPhase = 'start' | 'reveal' | 'hold' | 'zoom' | 'done';

const LETTERS = 'PRIYANSHU'.split('');

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<IntroPhase>('start');
  const [centerOffset, setCenterOffset] = useState({ x: 0, y: 0 });
  const heroLetterRef = useRef<HTMLSpanElement | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      document.body.style.overflow = prevOverflow;
      setPhase('done');
      onComplete();
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Gentle brief hold + fade even under reduced motion so the intro still reads cleanly
      const tr1 = window.setTimeout(() => setPhase('hold'), 60);
      const tr2 = window.setTimeout(() => setPhase('zoom'), 950);
      const tr3 = window.setTimeout(finish, 1450);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.clearTimeout(tr1);
        window.clearTimeout(tr2);
        window.clearTimeout(tr3);
      };
    }

    // Trigger reveal strictly after first paint so CSS transitions run smoothly
    const raf = requestAnimationFrame(() => {
      setPhase('reveal');
    });
    const t1 = window.setTimeout(() => setPhase('hold'), 1000);
    const t2 = window.setTimeout(() => {
      const el = heroLetterRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        setCenterOffset({
          x: window.innerWidth / 2 - (rect.left + rect.width / 2),
          y: window.innerHeight / 2 - (rect.top + rect.height / 2),
        });
      }
      setPhase('zoom');
    }, 1800);
    const t3 = window.setTimeout(finish, 2750);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    setPhase('done');
    onComplete();
  };

  if (phase === 'done') return null;

  const isStart = phase === 'start';
  const isHold = phase === 'hold';
  const isZoom = phase === 'zoom';

  return (
    <div
      aria-label="Intro animation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505] transition-opacity ease-out ${
        isZoom ? 'pointer-events-none opacity-0 duration-[850ms]' : 'opacity-100 duration-300'
      }`}
    >
      {/* Subtle deep crimson center studio glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-transform duration-[900ms] ease-out ${
          isZoom ? 'scale-150 opacity-100' : 'scale-100 opacity-75'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(220, 20, 60, 0.45) 0%, rgba(120, 10, 28, 0.18) 38%, rgba(5, 5, 5, 0) 70%)',
        }}
      />

      {/* Full PRIYANSHU wordmark — crimson P zooms directly through screen center */}
      <div className="relative z-10 flex items-center justify-center px-6">
        <div
          className="font-display flex items-center text-[clamp(2.3rem,9vw,8rem)] font-extrabold leading-none tracking-[-0.03em] select-none"
          aria-label="PRIYANSHU"
        >
          {LETTERS.map((char, idx) => {
            const isHeroLetter = idx === 0;
            let opacity = 1;
            let transform = 'translate3d(0, 0, 0) scale(1)';

            if (isStart) {
              opacity = 0;
              transform = 'translate3d(0, 34px, 0) scale(0.92)';
            } else if (isZoom) {
              if (isHeroLetter) {
                opacity = 1;
                transform = `translate3d(${centerOffset.x.toFixed(1)}px, ${centerOffset.y.toFixed(1)}px, 0) scale(42)`;
              } else {
                opacity = 0;
                transform = 'translate3d(28px, 0, 0) scale(0.9)';
              }
            }

            return (
              <span
                key={`${char}-${idx}`}
                ref={isHeroLetter ? heroLetterRef : undefined}
                className="inline-block will-change-transform"
                style={{
                  color: isHeroLetter ? '#DC143C' : '#FFFFFF',
                  opacity,
                  transform,
                  transitionProperty: 'transform, opacity',
                  transitionDuration: isZoom
                    ? isHeroLetter
                      ? '900ms'
                      : '280ms'
                    : '620ms',
                  transitionDelay: isZoom || isStart ? '0ms' : `${idx * 48}ms`,
                  transitionTimingFunction: isZoom
                    ? 'cubic-bezier(0.7, 0, 0.2, 1)'
                    : 'cubic-bezier(0.22, 1, 0.36, 1)',
                  transformOrigin: 'center center',
                  textShadow: isHeroLetter
                    ? '0 0 42px rgba(220, 20, 60, 0.55)'
                    : '0 0 24px rgba(0, 0, 0, 0.6)',
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      </div>

      {/* Subtle caption during hold */}
      <p
        className={`relative z-10 mt-6 font-mono text-[11px] tracking-[0.32em] text-neutral-300 transition-all duration-500 ${
          isHold
            ? 'translate-y-0 opacity-100'
            : 'translate-y-2 opacity-0'
        }`}
      >
        GUPTA · MUMBAI
      </p>

      {/* Bottom progress hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
      >
        <div
          className="h-full origin-left bg-[#DC143C] transition-transform ease-out"
          style={{
            transform: isZoom
              ? 'scaleX(1)'
              : isHold
                ? 'scaleX(0.82)'
                : isStart
                  ? 'scaleX(0.02)'
                  : 'scaleX(0.45)',
            transitionDuration: isStart
              ? '0ms'
              : isZoom
                ? '650ms'
                : '800ms',
          }}
        />
      </div>

      {/* Quiet skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className={`fixed bottom-6 right-6 z-20 rounded-full border border-white/15 bg-black/50 px-4 py-1.5 text-[11px] font-medium text-neutral-300 transition-all hover:border-[#DC143C] hover:text-white cursor-pointer ${
          isZoom ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Skip intro
      </button>
    </div>
  );
}
