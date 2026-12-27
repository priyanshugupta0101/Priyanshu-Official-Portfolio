import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroOverlayProps {
  onComplete: () => void;
}

const LETTERS = 'PRIYANSHU'.split('');

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const wordRef = useRef<HTMLDivElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      document.body.style.overflow = prevOverflow;
      window.scrollTo(0, 0);
      setDone(true);
      onComplete();
    };

    const overlay = overlayRef.current;
    const word = wordRef.current;
    if (!overlay || !word) {
      finish();
      return;
    }

    const letters = Array.from(word.children) as HTMLSpanElement[];
    const pLetter = letters[0];
    const otherLetters = letters.slice(1);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });

      if (prefersReduced) {
        tl.fromTo(
          letters,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'power2.out' },
        ).to(overlay, {
          opacity: 0,
          duration: 0.5,
          delay: 0.55,
          ease: 'power2.out',
        });
        return;
      }

      gsap.set(letters, { y: 110, opacity: 0, force3D: true });
      gsap.set(pLetter, { transformOrigin: '21% 50%' });

      tl.to(letters, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.075,
        ease: 'power4.out',
      })
        .to(
          skipRef.current,
          {
            opacity: 0,
            duration: 0.25,
            ease: 'power1.out',
          },
          '+=0.2',
        )
        .to(
          otherLetters,
          {
            opacity: 0,
            x: 36,
            duration: 0.35,
            stagger: 0.015,
            ease: 'power2.in',
          },
          '<',
        )
        .to(
          pLetter,
          {
            x: () => {
              const rect = pLetter.getBoundingClientRect();
              return window.innerWidth / 2 - (rect.left + rect.width * 0.21);
            },
            y: () => {
              const rect = pLetter.getBoundingClientRect();
              return window.innerHeight / 2 - (rect.top + rect.height * 0.5);
            },
            scale: 480,
            duration: 1.35,
            ease: 'sine.in',
            force3D: true,
          },
          '<',
        )
        .to(
          overlay,
          {
            opacity: 0,
            duration: 0.65,
            ease: 'power2.out',
          },
          '-=0.18',
        );
    }, overlayRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    setDone(true);
    onComplete();
  };

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="Intro animation"
      className="fixed inset-0 z-[100] flex h-screen w-screen flex-nowrap items-center justify-center overflow-hidden bg-black"
    >
      <div
        ref={wordRef}
        aria-label="PRIYANSHU"
        className="font-sixcaps flex flex-nowrap items-center justify-center whitespace-nowrap select-none text-[#DC143C] leading-[0.85]"
        style={{
          fontSize: 'clamp(5.6rem, 26vw, 23rem)',
          gap: '0.025em',
          letterSpacing: '0.015em',
        }}
      >
        {LETTERS.map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            className="inline-block shrink-0 whitespace-nowrap will-change-transform"
          >
            {char}
          </span>
        ))}
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 z-20 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-[11px] font-medium text-neutral-300 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer"
      >
        Skip intro
      </button>
    </div>
  );
}
