import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { VAULT_PROJECTS, type ProjectItem } from '../data/portfolio';
import { soundEngine } from '../utils/soundFx';

interface BlackHoleProjectsStageProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects?: () => void;
  allProjectsOpen?: boolean;
}

const KIND_BADGE_CLASS: Record<ProjectItem['kind'], string> = {
  platform: 'border-[#DC143C]/60 bg-[#DC143C]/18 text-[#ff8fa3]',
  project: 'border-white/20 bg-white/[0.06] text-neutral-200',
  service: 'border-amber-400/45 bg-amber-500/12 text-amber-200',
  'client-service': 'border-rose-400/50 bg-rose-500/14 text-rose-200',
};

// =============================================================================
// 1) SEQUENCE TIMING — Spiral Open -> Cards Spiral Out to 2 Columns -> Vanish
// =============================================================================
const BH_OPEN_END = 0.85;
const CARD_START = 0.62;
const CARD_STAGGER = 0.16;
const CARD_SPIRAL_DUR = 0.44;
const CARD_LAND_DUR = 0.56;
const CARD_TOTAL_DUR = CARD_SPIRAL_DUR + CARD_LAND_DUR; // ~1.0s per card
const LAST_CARD_LAND = CARD_START + (VAULT_PROJECTS.length - 1) * CARD_STAGGER + CARD_TOTAL_DUR; // ~2.42s
const BH_HOLD_END = CARD_START + (VAULT_PROJECTS.length - 1) * CARD_STAGGER + CARD_SPIRAL_DUR + 0.35; // ~2.21s
const BH_COLLAPSE_END = BH_HOLD_END + 0.85; // ~3.06s

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutCubic(t: number) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInCubic(t: number) {
  const x = clamp01(t);
  return x * x * x;
}

function easeOutBack(t: number) {
  const x = clamp01(t);
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function hash(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// =============================================================================
// 2) GALAXY STARFIELD + MOVIE-STYLE SPIRAL BLACK HOLE VORTEX (Canvas 2D)
// =============================================================================
interface GalaxyStar {
  xNorm: number;
  yNorm: number;
  size: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tint: 'white' | 'blue' | 'rose' | 'violet';
}

const GALAXY_STARS: GalaxyStar[] = Array.from({ length: 135 }, (_, i) => {
  const r = hash(i * 6.7);
  // Subtle diagonal Milky Way clustering
  const along = hash(i * 3.3);
  const across = (hash(i * 8.1) - 0.5) * (r < 0.55 ? 0.42 : 1.0);
  const cluster = r < 0.55;
  const xNorm = cluster ? clamp01(along) : hash(i * 11.9);
  const yNorm = cluster
    ? clamp01(0.18 + along * 0.64 + across * 0.65)
    : hash(i * 14.3);

  return {
    xNorm,
    yNorm,
    size: r < 0.72 ? 0.65 + hash(i * 17.3) * 1.15 : 1.45 + hash(i * 21.1) * 1.3,
    alpha: 0.22 + hash(i * 25.7) * 0.68,
    twinklePhase: hash(i * 29.3) * Math.PI * 2,
    twinkleSpeed: 0.8 + hash(i * 31.1) * 2.1,
    tint:
      i % 9 === 0
        ? 'rose'
        : i % 5 === 0
          ? 'blue'
          : i % 7 === 0
            ? 'violet'
            : 'white',
  };
});

interface VortexParticle {
  baseAngle: number;
  radiusNorm: number;
  speed: number;
  arcLen: number;
  size: number;
  hue: 'white' | 'amber' | 'crimson';
  alpha: number;
}

const VORTEX_PARTICLES: VortexParticle[] = Array.from({ length: 105 }, (_, i) => {
  const r = hash(i * 4.7);
  return {
    baseAngle: hash(i * 9.3) * Math.PI * 2,
    radiusNorm: 0.44 + Math.pow(r, 0.85) * 1.5,
    speed: 1.9 + (1 - r) * 3.8 + hash(i * 13.1) * 0.9,
    arcLen: 0.14 + (1 - r) * 0.24,
    size: 0.9 + hash(i * 19.7) * 2.0,
    hue: i % 5 === 0 ? 'white' : i % 2 === 0 ? 'amber' : 'crimson',
    alpha: 0.28 + hash(i * 23.9) * 0.62,
  };
});

interface SpiralArmSpec {
  angleOffset: number;
  tightness: number;
  turns: number;
  maxRadiusMul: number;
  thickness: number;
  hue: 'white' | 'amber' | 'crimson';
  alpha: number;
  phase: number;
}

const MAIN_SPIRAL_ARMS: SpiralArmSpec[] = Array.from({ length: 18 }, (_, i) => {
  const primary = i < 6;
  return {
    angleOffset: (i / (primary ? 6 : 12)) * Math.PI * 2 + (primary ? 0 : 0.26),
    tightness: primary ? 0.56 : 0.46 + (i % 3) * 0.08,
    turns: primary ? 2.15 : 1.7 + (i % 3) * 0.32,
    maxRadiusMul: primary ? 2.75 : 2.1 + (i % 4) * 0.28,
    thickness: primary ? 1.0 : 0.48 + (i % 3) * 0.18,
    hue: i % 6 === 0 ? 'white' : i % 3 === 1 ? 'amber' : 'crimson',
    alpha: primary ? 0.86 : 0.42 + (i % 3) * 0.12,
    phase: hash(i * 5.9) * Math.PI * 2,
  };
});

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: 'white' | 'amber' | 'crimson';
}

function drawGalaxyStarfield(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  time: number,
) {
  // Subtle diagonal Milky Way dust wash
  ctx.save();
  const mwGrad = ctx.createLinearGradient(0, h * 0.1, w, h * 0.9);
  mwGrad.addColorStop(0, 'rgba(76, 29, 149, 0.0)');
  mwGrad.addColorStop(0.28, 'rgba(88, 28, 135, 0.11)');
  mwGrad.addColorStop(0.52, 'rgba(190, 18, 60, 0.11)');
  mwGrad.addColorStop(0.76, 'rgba(30, 58, 138, 0.09)');
  mwGrad.addColorStop(1, 'rgba(4, 3, 8, 0.0)');
  ctx.fillStyle = mwGrad;
  ctx.fillRect(0, 0, w, h);

  // Twinkling stars
  for (let i = 0; i < GALAXY_STARS.length; i++) {
    const st = GALAXY_STARS[i];
    const x = st.xNorm * w;
    const y = st.yNorm * h;
    const tw = 0.55 + 0.45 * Math.sin(time * st.twinkleSpeed + st.twinklePhase);
    const a = st.alpha * tw;

    ctx.fillStyle =
      st.tint === 'blue'
        ? `rgba(186, 214, 255, ${a.toFixed(3)})`
        : st.tint === 'rose'
          ? `rgba(255, 196, 208, ${a.toFixed(3)})`
          : st.tint === 'violet'
            ? `rgba(216, 198, 255, ${a.toFixed(3)})`
            : `rgba(255, 252, 248, ${a.toFixed(3)})`;

    ctx.beginPath();
    ctx.arc(x, y, st.size, 0, Math.PI * 2);
    ctx.fill();

    // Soft cross-glint on a few brightest stars
    if (st.size > 2.25 && tw > 0.78) {
      const glintLen = st.size * 3.1;
      ctx.strokeStyle = `rgba(255, 248, 244, ${(a * 0.42).toFixed(3)})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x - glintLen, y);
      ctx.lineTo(x + glintLen, y);
      ctx.moveTo(x, y - glintLen);
      ctx.lineTo(x, y + glintLen);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function strokeSpiralArm(
  ctx: CanvasRenderingContext2D,
  coreR: number,
  maxR: number,
  startAngle: number,
  turns: number,
  widthBase: number,
  colorRgb: string,
  peakAlpha: number,
  steps = 48,
) {
  const segCount = 6;
  const stepsPerSeg = Math.max(4, Math.floor(steps / segCount));

  for (let s = 0; s < segCount; s++) {
    const f0 = s / segCount;
    const f1 = (s + 1) / segCount;
    const fm = (f0 + f1) * 0.5;
    const env = Math.pow(Math.sin(clamp01(fm) * Math.PI), 0.72) * (1 - fm * 0.52);
    const a = peakAlpha * env;
    if (a < 0.01) continue;

    ctx.strokeStyle = `rgba(${colorRgb}, ${a.toFixed(3)})`;
    ctx.lineWidth = Math.max(0.7, widthBase * (1 - fm * 0.76));
    ctx.lineCap = 'round';
    ctx.beginPath();

    for (let k = 0; k <= stepsPerSeg; k++) {
      const u = f0 + (k / stepsPerSeg) * (f1 - f0);
      const r = coreR + (maxR - coreR) * Math.pow(u, 1.32);
      const theta = startAngle + u * turns * Math.PI * 2;
      const x = Math.cos(theta) * r;
      const y = Math.sin(theta) * r * 0.96;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}

function drawSpiralBlackHole(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  seqTime: number,
  pulseAmount: number,
) {
  if (seqTime < 0 || seqTime >= BH_COLLAPSE_END) return;

  const small = w < 640;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const baseCoreR = small ? Math.min(w * 0.14, 52) : Math.min(w * 0.088, 86);

  let open = 0;
  let vanishAlpha = 0;
  let spinSpeedMul = 1;
  let collapseFlash = 0;
  let tightnessBoost = 0;

  if (seqTime < BH_OPEN_END) {
    const p = seqTime / BH_OPEN_END;
    open = easeOutBack(p) * 0.92 + easeOutCubic(p) * 0.08;
    vanishAlpha = clamp01(p * 1.65);
    spinSpeedMul = 2.4 - easeOutCubic(p) * 1.1;
  } else if (seqTime < BH_HOLD_END) {
    open = 1 + pulseAmount * 0.08;
    vanishAlpha = 1;
    spinSpeedMul = 1.35 + pulseAmount * 0.85;
  } else {
    const p = (seqTime - BH_HOLD_END) / (BH_COLLAPSE_END - BH_HOLD_END);
    open = Math.max(0.01, 1 - easeInCubic(p));
    vanishAlpha = clamp01(1 - Math.pow(p, 1.7));
    spinSpeedMul = 1.35 + p * 3.8;
    tightnessBoost = p * 0.65;
    collapseFlash = Math.sin(clamp01(p / 0.88) * Math.PI) * Math.pow(p, 0.95);
  }

  const coreR = Math.max(2, baseCoreR * open);
  const spinAngle = seqTime * 2.15 * spinSpeedMul;

  ctx.save();
  ctx.globalAlpha = vanishAlpha;

  // Deep gravitational glow aura
  const auraR = coreR * 4.4;
  const aura = ctx.createRadialGradient(cx, cy, coreR * 0.65, cx, cy, auraR);
  aura.addColorStop(0, `rgba(255, 195, 145, ${0.32 + pulseAmount * 0.2})`);
  aura.addColorStop(0.24, 'rgba(220, 20, 60, 0.3)');
  aura.addColorStop(0.55, 'rgba(95, 6, 26, 0.14)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, cy, auraR, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);

  // Continuous logarithmic spiral arms
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  for (let i = 0; i < MAIN_SPIRAL_ARMS.length; i++) {
    const arm = MAIN_SPIRAL_ARMS[i];
    const startA =
      arm.angleOffset +
      spinAngle * (0.85 + arm.tightness * 0.55) +
      Math.sin(seqTime * 1.4 + arm.phase) * 0.08;
    const maxR = coreR * arm.maxRadiusMul * (0.95 + Math.sin(seqTime * 2 + arm.phase) * 0.05);
    const turns = arm.turns + tightnessBoost;
    const baseW = (small ? 10 : 16) * arm.thickness;

    strokeSpiralArm(
      ctx,
      coreR * 0.88,
      maxR * 1.06,
      startA - 0.04,
      turns,
      baseW * 1.9,
      '220, 20, 60',
      arm.alpha * 0.28,
    );

    const midColor =
      arm.hue === 'white'
        ? '255, 224, 188'
        : arm.hue === 'amber'
          ? '255, 118, 56'
          : '235, 34, 72';
    strokeSpiralArm(
      ctx,
      coreR * 0.9,
      maxR,
      startA,
      turns,
      baseW * 0.78,
      midColor,
      arm.alpha * 0.58,
    );

    if (i < 6) {
      strokeSpiralArm(
        ctx,
        coreR * 0.92,
        maxR * 0.88,
        startA + 0.025,
        turns,
        baseW * 0.22,
        '255, 248, 236',
        arm.alpha * (0.72 + pulseAmount * 0.28),
      );
    }
  }

  for (let i = 0; i < VORTEX_PARTICLES.length; i++) {
    const pt = VORTEX_PARTICLES[i];
    const r = coreR * pt.radiusNorm * (1 + pulseAmount * 0.08);
    const headAngle = pt.baseAngle + seqTime * pt.speed * spinSpeedMul * 0.55;
    const tailAngle = headAngle - pt.arcLen * (0.85 + spinSpeedMul * 0.25);

    const rgb =
      pt.hue === 'white'
        ? '255, 246, 232'
        : pt.hue === 'amber'
          ? '255, 142, 72'
          : '220, 20, 60';

    ctx.strokeStyle = `rgba(${rgb}, ${(pt.alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = pt.size;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r, tailAngle, headAngle);
    ctx.stroke();
  }

  ctx.restore();

  // Pitch-black center void
  const voidGrad = ctx.createRadialGradient(0, 0, coreR * 0.62, 0, 0, coreR * 1.12);
  voidGrad.addColorStop(0, '#000000');
  voidGrad.addColorStop(0.78, '#020102');
  voidGrad.addColorStop(0.94, 'rgba(32, 3, 10, 0.86)');
  voidGrad.addColorStop(1, 'rgba(220, 20, 60, 0)');
  ctx.fillStyle = voidGrad;
  ctx.beginPath();
  ctx.arc(0, 0, coreR * 1.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(0, 0, coreR * 0.88, 0, Math.PI * 2);
  ctx.fill();

  // Fast-spinning luminous inner rim arcs
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const rimSwirls = 5;
  for (let i = 0; i < rimSwirls; i++) {
    const a0 = (i / rimSwirls) * Math.PI * 2 + spinAngle * 1.9;
    const sweep = Math.PI * (0.48 + (i % 2) * 0.16);
    const rimGrad = ctx.createLinearGradient(
      Math.cos(a0) * coreR,
      Math.sin(a0) * coreR,
      Math.cos(a0 + sweep) * coreR,
      Math.sin(a0 + sweep) * coreR,
    );
    rimGrad.addColorStop(0, 'rgba(255, 250, 240, 0)');
    rimGrad.addColorStop(0.45, `rgba(255, 195, 130, ${0.82 + pulseAmount * 0.18})`);
    rimGrad.addColorStop(0.78, 'rgba(255, 248, 236, 0.96)');
    rimGrad.addColorStop(1, 'rgba(220, 20, 60, 0)');

    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = (small ? 2.4 : 3.4) + pulseAmount * 2.0;
    ctx.shadowColor = 'rgba(255, 82, 58, 0.92)';
    ctx.shadowBlur = 16 + pulseAmount * 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, coreR * (0.94 + (i % 2) * 0.05), a0, a0 + sweep);
    ctx.stroke();
  }
  ctx.shadowBlur = 0;

  if (seqTime < BH_OPEN_END + 0.35) {
    const rp = easeOutCubic(seqTime / (BH_OPEN_END + 0.35));
    ctx.strokeStyle = `rgba(255, 205, 170, ${(1 - rp) * 0.45})`;
    ctx.lineWidth = (1 - rp) * 4.5 + 0.6;
    ctx.beginPath();
    ctx.arc(0, 0, coreR * (0.95 + rp * 1.9), 0, Math.PI * 2);
    ctx.stroke();
  }

  if (collapseFlash > 0.01) {
    const flashR = Math.max(14, baseCoreR * (0.6 + collapseFlash * 1.45));
    const fg = ctx.createRadialGradient(0, 0, 0, 0, 0, flashR);
    fg.addColorStop(0, `rgba(255, 252, 245, ${collapseFlash})`);
    fg.addColorStop(0.24, `rgba(255, 148, 86, ${collapseFlash * 0.7})`);
    fg.addColorStop(0.55, `rgba(220, 20, 60, ${collapseFlash * 0.4})`);
    fg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(0, 0, flashR, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawEmbers(ctx: CanvasRenderingContext2D, embers: Ember[]) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < embers.length; i++) {
    const e = embers[i];
    const t = clamp01(e.life / e.maxLife);
    const a = (1 - t) * 0.9;
    ctx.fillStyle =
      e.hue === 'white'
        ? `rgba(255, 246, 230, ${a})`
        : e.hue === 'amber'
          ? `rgba(255, 138, 70, ${a})`
          : `rgba(220, 20, 60, ${a})`;
    ctx.beginPath();
    ctx.arc(e.x, e.y, Math.max(0.5, e.size * (1 - t * 0.45)), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// =============================================================================
// 3) COMPONENT: SPIRAL BLACK HOLE -> TWO VERTICAL COLUMNS (LEFT 3 & RIGHT 3)
// =============================================================================
export function BlackHoleProjectsStage({
  onSelectProject,
  onViewAllProjects,
  allProjectsOpen = false,
}: BlackHoleProjectsStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const releasedFlagsRef = useRef<boolean[]>(VAULT_PROJECTS.map(() => false));
  const landedFlagsRef = useRef<boolean[]>(VAULT_PROJECTS.map(() => false));
  const bhOpenedSoundRef = useRef(false);
  const bhClosedSoundRef = useRef(false);
  const seqTimeRef = useRef(-1);
  const seqPlayingRef = useRef(false);
  const pulseRef = useRef(0);
  const embersRef = useRef<Ember[]>([]);
  const hasTriggeredRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  useEffect(() => soundEngine.subscribe(setMuted), []);

  const spawnEmbers = useCallback((x: number, y: number, count: number) => {
    const hues: Array<Ember['hue']> = ['white', 'amber', 'crimson'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 45 + Math.random() * 145;
      embersRef.current.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.0 + Math.random() * 2.1,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.7,
        hue: hues[i % hues.length],
      });
    }
  }, []);

  const resetCardsHidden = useCallback(() => {
    cardRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translate3d(0px, 0px, 0px) scale(0.08)';
      el.style.pointerEvents = 'none';
    });
  }, []);

  const setCardsResting = useCallback(() => {
    cardRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity = '1';
      el.style.transform = '';
      el.style.pointerEvents = 'auto';
    });
  }, []);

  const playSequence = useCallback(() => {
    soundEngine.unlock();
    if (reducedMotion) {
      setCardsResting();
      return;
    }
    seqTimeRef.current = 0;
    seqPlayingRef.current = true;
    pulseRef.current = 0;
    embersRef.current = [];
    releasedFlagsRef.current = VAULT_PROJECTS.map(() => false);
    landedFlagsRef.current = VAULT_PROJECTS.map(() => false);
    bhOpenedSoundRef.current = true;
    bhClosedSoundRef.current = false;
    resetCardsHidden();
    soundEngine.playBlackHoleAppear(BH_OPEN_END);
  }, [reducedMotion, resetCardsHidden, setCardsResting]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const host = stageRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (reducedMotion) {
      setCardsResting();
    } else {
      resetCardsHidden();
    }

    let width = 0;
    let height = 0;
    const resizeCanvas = () => {
      const r = host.getBoundingClientRect();
      width = Math.max(Math.round(r.width), 320);
      height = Math.max(Math.round(r.height), 420);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(host);

    let inView = false;
    let rafId = 0;
    let lastTs = performance.now();
    let starTime = 0;

    // Cache each card's resting offset from the stage center so it spirals seamlessly into its exact grid column slot
    const updateCards = (seqT: number) => {
      const hostRect = host.getBoundingClientRect();
      const centerX = hostRect.left + hostRect.width * 0.5;
      const centerY = hostRect.top + hostRect.height * 0.5;
      const spiralR = Math.min(hostRect.width * 0.16, 105);

      for (let i = 0; i < VAULT_PROJECTS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const startT = CARD_START + i * CARD_STAGGER;
        if (seqT < startT) {
          el.style.opacity = '0';
          el.style.transform = 'translate3d(0px, 0px, 0px) scale(0.08)';
          el.style.pointerEvents = 'none';
          continue;
        }

        const localT = seqT - startT;

        if (!releasedFlagsRef.current[i]) {
          releasedFlagsRef.current[i] = true;
          pulseRef.current = 1;
          spawnEmbers(width * 0.5, height * 0.5, 10);
          soundEngine.playProjectSpiralRelease(i, i % 2 === 0 ? -0.42 : 0.42);
        }

        // Clean resting state once landed inside left/right column slot
        if (localT >= CARD_TOTAL_DUR) {
          if (!landedFlagsRef.current[i]) {
            landedFlagsRef.current[i] = true;
            soundEngine.playProjectLand(i, i % 2 === 0 ? -0.42 : 0.42);
          }
          el.style.opacity = '1';
          el.style.transform = '';
          el.style.pointerEvents = 'auto';
          continue;
        }

        // Compute resting slot center using offsetParent coordinates (transform-independent)
        const baseX = el.offsetLeft + el.offsetWidth * 0.5;
        const baseY = el.offsetTop + el.offsetHeight * 0.5;
        // Translate coordinates from offsetParent relative to stage center
        const targetOffsetX = baseX - width * 0.5;
        const targetOffsetY = baseY - height * 0.5;

        // If offsetLeft is inside a nested grid container, calculate exact delta once via layout parent
        const relLeft =
          (el.offsetParent as HTMLElement | null)?.offsetLeft ?? 0;
        const relTop =
          (el.offsetParent as HTMLElement | null)?.offsetTop ?? 0;
        const slotX = relLeft + baseX - (hostRect.width * 0.5);
        const slotY = relTop + baseY - (hostRect.height * 0.5);

        // Fallback check ensures exact centering inside stage even if DOM nesting changes
        const finalSlotX = Number.isFinite(slotX) ? slotX : targetOffsetX;
        const finalSlotY = Number.isFinite(slotY) ? slotY : targetOffsetY;
        void centerX;
        void centerY;

        const startAngle = (i / VAULT_PROJECTS.length) * Math.PI * 2;
        const endAngle = startAngle + Math.PI * 1.65;

        if (localT <= CARD_SPIRAL_DUR) {
          // Phase 1: Emerge from center pitch-black hole & spiral smoothly around
          const p = clamp01(localT / CARD_SPIRAL_DUR);
          const r = Math.pow(p, 1.1) * spiralR;
          const theta = startAngle + p * Math.PI * 1.65;
          const curX = Math.cos(theta) * r;
          const curY = Math.sin(theta) * r * 0.9;
          const dx = curX - finalSlotX;
          const dy = curY - finalSlotY;
          const scale = 0.08 + easeOutCubic(p) * 0.62;
          const rot = (1 - p) * -28 + Math.sin(theta) * 10;

          el.style.opacity = String(clamp01(p * 3.0).toFixed(3));
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.pointerEvents = 'none';
        } else {
          // Phase 2: Break cleanly off the spiral & glide into its assigned Left or Right column slot
          const p = clamp01((localT - CARD_SPIRAL_DUR) / CARD_LAND_DUR);
          const e = easeInOutCubic(p);
          const startX = Math.cos(endAngle) * spiralR;
          const startY = Math.sin(endAngle) * spiralR * 0.9;
          const curX = startX + (finalSlotX - startX) * e;
          const curY = startY + (finalSlotY - startY) * e;
          const dx = curX - finalSlotX;
          const dy = curY - finalSlotY;
          const scale = 0.7 + easeOutBack(p) * 0.3;
          const rot = (1 - e) * (i % 2 === 0 ? -12 : 12);

          el.style.opacity = '1';
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          el.style.pointerEvents = p > 0.85 ? 'auto' : 'none';
        }
      }
    };

    const triggerObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (entry.isIntersecting && !hasTriggeredRef.current && !reducedMotion) {
          hasTriggeredRef.current = true;
          seqTimeRef.current = 0;
          seqPlayingRef.current = true;
          pulseRef.current = 0;
          embersRef.current = [];
          releasedFlagsRef.current = VAULT_PROJECTS.map(() => false);
          landedFlagsRef.current = VAULT_PROJECTS.map(() => false);
          bhOpenedSoundRef.current = false;
          bhClosedSoundRef.current = false;
        }
      },
      { threshold: 0.22 },
    );
    triggerObs.observe(host);

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (inView || reducedMotion) {
        starTime += reducedMotion ? 0 : dt;
        ctx.clearRect(0, 0, width, height);

        // Persistent calm galaxy starfield behind everything
        drawGalaxyStarfield(ctx, width, height, starTime);

        if (!reducedMotion) {
          const listEmbers = embersRef.current;
          for (let i = listEmbers.length - 1; i >= 0; i--) {
            const em = listEmbers[i];
            em.life += dt;
            if (em.life >= em.maxLife) {
              listEmbers.splice(i, 1);
              continue;
            }
            em.x += em.vx * dt;
            em.y += em.vy * dt;
          }

          pulseRef.current = Math.max(0, pulseRef.current - dt * 2.5);

          if (seqPlayingRef.current) {
            seqTimeRef.current += dt;
            if (!bhOpenedSoundRef.current) {
              bhOpenedSoundRef.current = true;
              soundEngine.playBlackHoleAppear(BH_OPEN_END);
            }
            if (seqTimeRef.current >= BH_HOLD_END && !bhClosedSoundRef.current) {
              bhClosedSoundRef.current = true;
              soundEngine.playBlackHoleClose();
            }
            drawSpiralBlackHole(ctx, width, height, seqTimeRef.current, pulseRef.current);
            updateCards(seqTimeRef.current);

            if (
              seqTimeRef.current >= Math.max(BH_COLLAPSE_END, LAST_CARD_LAND) &&
              listEmbers.length === 0
            ) {
              seqPlayingRef.current = false;
              setCardsResting();
            }
          }

          if (listEmbers.length > 0) {
            drawEmbers(ctx, listEmbers);
          }
        }
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      triggerObs.disconnect();
      ro.disconnect();
    };
  }, [reducedMotion, resetCardsHidden, setCardsResting, spawnEmbers]);

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden rounded-3xl border border-white/[0.09] px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
    >
      {/* Galaxy Starfield + Spiral Black Hole Vortex Canvas (black hole vanishes after cards land) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      />

      {/* Two Vertical Columns: 3 Featured Items on Left, 3 on Right */}
      <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:gap-x-10 sm:gap-y-6 lg:gap-x-16 lg:gap-y-6">
        {VAULT_PROJECTS.map((project, idx) => (
          <button
            key={project.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectProject(project)}
            className="vault-card group flex min-h-[124px] w-full flex-col justify-between rounded-2xl p-4 text-left will-change-transform sm:min-h-[154px] sm:p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC143C]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#DC143C] sm:text-[11px]">
                  {project.index}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold tracking-wide sm:text-[10px] ${KIND_BADGE_CLASS[project.kind]}`}
                >
                  {project.kindLabel}
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </div>

            <div className="mt-3">
              <h3 className="font-display text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#ff4d6d] sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-400 sm:text-sm">
                {project.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Controls: Mute, Replay, and View All Projects */}
      <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => soundEngine.toggleMute()}
          aria-label={muted ? 'Unmute vortex sound effects' : 'Mute vortex sound effects'}
          title={muted ? 'Unmute sound' : 'Mute sound'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0B0810]/85 text-neutral-200 transition-colors hover:border-[#DC143C]/70 hover:text-white cursor-pointer"
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#DC143C]" />
          )}
        </button>
        <button
          type="button"
          onClick={playSequence}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0810]/85 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-[#DC143C]/70 hover:text-white cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#DC143C]" />
          <span>Replay</span>
        </button>
        {onViewAllProjects && (
          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-2 rounded-full bg-[#DC143C] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(220,20,60,0.38)] transition-colors hover:bg-[#b51031] cursor-pointer whitespace-nowrap"
          >
            <span>{allProjectsOpen ? 'Hide All Projects' : 'View All Projects'}</span>
            <ArrowDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                allProjectsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>
    </div>
  );
}
