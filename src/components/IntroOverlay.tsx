import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface IntroOverlayProps {
  onComplete: () => void;
}

const LETTERS = 'PRIYANSHU'.split('');

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const lettersRef = useRef<Array<SVGTextElement | null>>([]);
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
    const svg = svgRef.current;
    if (!overlay || !svg) {
      finish();
      return;
    }

    let cancelled = false;
    let ctx: gsap.Context | null = null;
    let safetyTimer = 0;

    const runSequence = () => {
      if (cancelled) return;

      const vw = Math.max(window.innerWidth, 320);
      const vh = Math.max(window.innerHeight, 400);
      svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

      const textEls = lettersRef.current.filter(
        (el): el is SVGTextElement => el !== null,
      );
      if (textEls.length === 0) {
        finish();
        return;
      }

      const probeSize = 260;
      const probeGap = 14;
      textEls.forEach((el) => {
        el.setAttribute('font-size', String(probeSize));
        el.setAttribute('x', '0');
        el.setAttribute('y', String(vh / 2));
      });

      const widths = textEls.map((el) => Math.max(el.getComputedTextLength(), 20));
      const totalProbeWidth =
        widths.reduce((acc, w) => acc + w, 0) + probeGap * (textEls.length - 1);

      const fitScale = Math.min((vw * 0.84) / totalProbeWidth, (vh * 0.6) / 230);
      const finalFontSize = Math.max(24, probeSize * fitScale);
      const finalGap = probeGap * fitScale;
      const scaledWidths = widths.map((w) => w * fitScale);
      const finalTotalWidth =
        scaledWidths.reduce((acc, w) => acc + w, 0) + finalGap * (textEls.length - 1);

      let cursorX = (vw - finalTotalWidth) / 2;
      const baseY = vh / 2;

      textEls.forEach((el, idx) => {
        el.setAttribute('font-size', finalFontSize.toFixed(2));
        el.setAttribute('x', cursorX.toFixed(2));
        el.setAttribute('y', baseY.toFixed(2));
        cursorX += scaledWidths[idx] + finalGap;
      });

      const pLetter = textEls[0];
      const otherLetters = textEls.slice(1);
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ onComplete: finish });

        if (prefersReduced) {
          tl.fromTo(
            textEls,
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

        const riseOffset = Math.min(vh * 0.16, 130);
        textEls.forEach((el) => {
          el.setAttribute('y', (baseY + riseOffset).toFixed(2));
        });
        gsap.set(textEls, { opacity: 0 });

        const proxy = { t: 0 };
        const startCx = vw / 2;
        const startCy = vh / 2;
        let targetCx = vw / 2;
        let targetCy = vh / 2;
        let maxZoom = 110;

        tl.to(textEls, {
          opacity: 1,
          attr: { y: baseY },
          duration: 0.88,
          stagger: 0.068,
          ease: 'power4.out',
        })
          .to(
            skipRef.current,
            {
              opacity: 0,
              duration: 0.25,
              ease: 'power1.out',
            },
            '+=0.22',
          )
          .to(
            otherLetters,
            {
              opacity: 0,
              duration: 0.34,
              stagger: 0.015,
              ease: 'power2.in',
            },
            '<',
          )
          .to(
            proxy,
            {
              t: 1,
              duration: 1.4,
              ease: 'sine.in',
              onStart: () => {
                const pBox = pLetter.getBBox();
                targetCx = pBox.x + pBox.width * 0.21;
                targetCy = pBox.y + pBox.height * 0.5;
                const safeStemW = Math.max(pBox.width * 0.08, 0.5);
                maxZoom = Math.max(
                  vw / safeStemW,
                  vh / Math.max(pBox.height * 0.24, 1),
                  110,
                );
              },
              onUpdate: () => {
                const zoom = Math.pow(maxZoom, proxy.t);
                const curW = vw / zoom;
                const curH = vh / zoom;
                const track = (1 - 1 / zoom) / (1 - 1 / maxZoom);
                const curCx = startCx + (targetCx - startCx) * track;
                const curCy = startCy + (targetCy - startCy) * track;
                svg.setAttribute(
                  'viewBox',
                  `${(curCx - curW / 2).toFixed(3)} ${(curCy - curH / 2).toFixed(3)} ${curW.toFixed(3)} ${curH.toFixed(3)}`,
                );
              },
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
            '-=0.22',
          );
      }, overlayRef);
    };

    let started = false;
    const startOnce = () => {
      if (started || cancelled) return;
      started = true;
      window.clearTimeout(safetyTimer);
      requestAnimationFrame(runSequence);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startOnce);
      safetyTimer = window.setTimeout(startOnce, 450);
    } else {
      startOnce();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      ctx?.revert();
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
      className="fixed inset-0 z-[100] h-screen w-screen overflow-hidden bg-black"
    >
      <svg
        ref={svgRef}
        aria-label="PRIYANSHU"
        className="block h-full w-full select-none"
        preserveAspectRatio="xMidYMid meet"
        textRendering="geometricPrecision"
      >
        {LETTERS.map((char, idx) => (
          <text
            key={`${char}-${idx}`}
            ref={(el) => {
              lettersRef.current[idx] = el;
            }}
            fill="#DC143C"
            fontFamily='"Six Caps", Impact, sans-serif'
            dominantBaseline="central"
            textAnchor="start"
          >
            {char}
          </text>
        ))}
      </svg>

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
