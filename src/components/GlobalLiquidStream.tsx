import { useEffect, useRef, type MutableRefObject, type RefObject } from 'react';

interface GlobalLiquidStreamProps {
  mainRef: RefObject<HTMLElement | null>;
  syncRef: MutableRefObject<(() => number) | null>;
  refreshKey?: string | number;
  onReachEnd?: (reached: boolean) => void;
}

// Knot: [x, y, headingDeg (0 right, 90 down, 180 left, 270 up), width, handleIn?, handleOut?]
type Knot = [number, number, number, number, number?, number?];

interface CubicCurve {
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
  w0: number;
  w1: number;
}

interface SampledLine {
  n: number;
  L: number;
  step: number;
  x: number[];
  y: number[];
  w: number[];
  nx: number[];
  ny: number[];
  at: number[];
}

interface PointAt {
  x: number;
  y: number;
  w: number;
  nx: number;
  ny: number;
}

const n1 = (v: number) => Math.round(v * 10) / 10;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

function buildCurves(knots: Knot[]): CubicCurve[] {
  const out: CubicCurve[] = [];
  for (let i = 1; i < knots.length; i++) {
    const a = knots[i - 1];
    const b = knots[i];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (far < 0.01) continue;
    const ha = far * (a[5] ?? 0.39);
    const hb = far * (b[4] ?? 0.39);
    const ra = (a[2] * Math.PI) / 180;
    const rb = (b[2] * Math.PI) / 180;
    out.push({
      x0: a[0],
      y0: a[1],
      cx1: a[0] + Math.cos(ra) * ha,
      cy1: a[1] + Math.sin(ra) * ha,
      cx2: b[0] - Math.cos(rb) * hb,
      cy2: b[1] - Math.sin(rb) * hb,
      x1: b[0],
      y1: b[1],
      w0: a[3],
      w1: b[3],
    });
  }
  return out;
}

function sampleCurves(cs: CubicCurve[], step = 5): SampledLine {
  if (!cs.length) {
    return { n: 0, L: 0, step: 1, x: [0], y: [0], w: [16], nx: [-1], ny: [0], at: [0] };
  }

  const X: number[] = [];
  const Y: number[] = [];
  const V: number[] = [];
  const A: number[] = [0];
  const at: number[] = [0];
  let L = 0;

  const far = cs.map((c) => Math.hypot(c.x1 - c.x0, c.y1 - c.y0) || 1);
  const grow = cs.map((c, i) => (c.w1 - c.w0) / far[i]);
  const G = grow
    .map((b, i) => {
      const a = i ? grow[i - 1] : 0;
      return a * b > 0 ? (2 * a * b) / (a + b) : 0;
    })
    .concat(0);

  for (let i = 0; i < cs.length; i++) {
    const c = cs[i];
    const approxLen =
      Math.hypot(c.cx1 - c.x0, c.cy1 - c.y0) +
      Math.hypot(c.cx2 - c.cx1, c.cy2 - c.cy1) +
      Math.hypot(c.x1 - c.cx2, c.y1 - c.cy2);
    const m = Math.max(3, Math.ceil(approxLen / Math.min(5, step)));
    for (let j = i ? 1 : 0; j <= m; j++) {
      const t = j / m;
      const u = 1 - t;
      const px =
        u * u * u * c.x0 +
        3 * u * u * t * c.cx1 +
        3 * u * t * t * c.cx2 +
        t * t * t * c.x1;
      const py =
        u * u * u * c.y0 +
        3 * u * u * t * c.cy1 +
        3 * u * t * t * c.cy2 +
        t * t * t * c.y1;
      if (X.length) {
        L += Math.hypot(px - X[X.length - 1], py - Y[Y.length - 1]);
        A.push(L);
      }
      X.push(px);
      Y.push(py);
      V.push(
        lerp(c.w0, c.w1, smooth(t)) +
          far[i] * (G[i] * t * u * u - G[i + 1] * t * t * u),
      );
    }
    at.push(L);
  }

  const n = Math.max(2, Math.ceil(L / step));
  const resStep = L / n || 1;
  const s: SampledLine = {
    n,
    L,
    step: resStep,
    x: [],
    y: [],
    w: [],
    nx: [],
    ny: [],
    at,
  };

  let k = 0;
  for (let i = 0; i <= n; i++) {
    const l = (L * i) / n;
    while (k < A.length - 2 && A[k + 1] < l) k++;
    const f = A[k + 1] > A[k] ? (l - A[k]) / (A[k + 1] - A[k]) : 0;
    s.x.push(lerp(X[k], X[k + 1], f));
    s.y.push(lerp(Y[k], Y[k + 1], f));
    s.w.push(lerp(V[k], V[k + 1], f));
  }

  for (let i = 0; i <= n; i++) {
    const dx = s.x[Math.min(n, i + 1)] - s.x[Math.max(0, i - 1)];
    const dy = s.y[Math.min(n, i + 1)] - s.y[Math.max(0, i - 1)];
    const d = Math.hypot(dx, dy) || 1;
    s.nx.push(-dy / d);
    s.ny.push(dx / d);
  }

  const c0 = cs[0];
  const d0 = Math.hypot(c0.cx1 - c0.x0, c0.cy1 - c0.y0);
  if (d0) {
    s.nx[0] = -(c0.cy1 - c0.y0) / d0;
    s.ny[0] = (c0.cx1 - c0.x0) / d0;
  }

  const cLast = cs[cs.length - 1];
  const dLast = Math.hypot(cLast.x1 - cLast.cx2, cLast.y1 - cLast.cy2);
  if (dLast) {
    s.nx[n] = -(cLast.y1 - cLast.cy2) / dLast;
    s.ny[n] = (cLast.x1 - cLast.cx2) / dLast;
  }

  return s;
}

function pointAt(s: SampledLine, l: number): PointAt {
  const e = l < 0 ? 0 : l > s.L ? s.n : -1;
  const o = l < 0 ? l : l - s.L;
  if (e >= 0) {
    return {
      x: s.x[e] + s.ny[e] * o,
      y: s.y[e] - s.nx[e] * o,
      w: s.w[e],
      nx: s.nx[e],
      ny: s.ny[e],
    };
  }
  const p = clamp(l / s.step, 0, s.n);
  const i = Math.min(p | 0, s.n - 1);
  const f = p - i;
  return {
    x: lerp(s.x[i], s.x[i + 1], f),
    y: lerp(s.y[i], s.y[i + 1], f),
    w: lerp(s.w[i], s.w[i + 1], f),
    nx: lerp(s.nx[i], s.nx[i + 1], f),
    ny: lerp(s.ny[i], s.ny[i + 1], f),
  };
}

function buildRibbonStrip(
  s: SampledLine,
  a: number,
  b: number,
  ox: number,
  oy: number,
  round: boolean,
): string {
  if (b - a < 0.5 || s.L < 1) return '';
  let left = '';
  let right = '';
  let was: PointAt | null = null;
  const end = Math.min(s.n, Math.floor((b - 0.5) / s.step));
  const indices: number[] = [];
  for (let i = Math.max(0, Math.ceil((a + 0.5) / s.step)); i <= end; i++) {
    indices.push(i);
  }

  const edge = (px: number, py: number, w: number, nx: number, ny: number) => {
    const h = w * 0.5;
    const x = px + ox * w;
    const y = py + oy * w;
    left += (left ? 'L' : 'M') + n1(x + nx * h) + ' ' + n1(y + ny * h);
    right = 'L' + n1(x - nx * h) + ' ' + n1(y - ny * h) + right;
  };

  const turn = (p: PointAt) => {
    if (!was) return;
    const d = was.nx * p.nx + was.ny * p.ny;
    if (d > 0.985) return;
    const t = Math.atan2(was.nx * p.ny - was.ny * p.nx, d);
    const k = Math.ceil(Math.abs(t) / 0.13);
    for (let j = 1; j < k; j++) {
      const f = j / k;
      const cos = Math.cos(t * f);
      const sin = Math.sin(t * f);
      edge(
        lerp(was.x, p.x, f),
        lerp(was.y, p.y, f),
        lerp(was.w, p.w, f),
        was.nx * cos - was.ny * sin,
        was.nx * sin + was.ny * cos,
      );
    }
  };

  const put = (p: PointAt) => {
    if (was) turn(p);
    edge(p.x, p.y, p.w, p.nx, p.ny);
    was = p;
  };

  put(pointAt(s, a));
  for (let i = 0; i < indices.length; i++) {
    const idx = indices[i];
    put({
      x: s.x[idx],
      y: s.y[idx],
      w: s.w[idx],
      nx: s.nx[idx],
      ny: s.ny[idx],
    });
  }

  const lastP = pointAt(s, b);
  turn(lastP);
  const h = lastP.w * 0.5;
  const x = lastP.x + ox * lastP.w;
  const y = lastP.y + oy * lastP.w;
  left += 'L' + n1(x + lastP.nx * h) + ' ' + n1(y + lastP.ny * h);
  right =
    (round ? 'A' + n1(h) + ' ' + n1(h) + ' 0 0 0 ' : 'L') +
    n1(x - lastP.nx * h) +
    ' ' +
    n1(y - lastP.ny * h) +
    right;

  return left + right + 'Z';
}

function getRelBox(scopeEl: HTMLElement, id: string) {
  const el = document.getElementById(id);
  if (!el) return null;
  const sRect = scopeEl.getBoundingClientRect();
  const eRect = el.getBoundingClientRect();
  return {
    top: eRect.top - sRect.top,
    height: el.offsetHeight,
  };
}

export function GlobalLiquidStream({
  mainRef,
  syncRef,
  refreshKey,
  onReachEnd,
}: GlobalLiquidStreamProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const shPathRef = useRef<SVGPathElement | null>(null);
  const sdPathRef = useRef<SVGPathElement | null>(null);
  const tpPathRef = useRef<SVGPathElement | null>(null);
  const crystalGroupRef = useRef<SVGGElement | null>(null);
  const crystalShRef = useRef<SVGPolygonElement | null>(null);
  const crystalSdRef = useRef<SVGPolygonElement | null>(null);
  const crystalTpRef = useRef<SVGPolygonElement | null>(null);
  const dotGlowRef = useRef<SVGCircleElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const reachedEndStateRef = useRef<boolean | null>(null);
  const onReachEndRef = useRef(onReachEnd);
  onReachEndRef.current = onReachEnd;

  const engineRef = useRef<{
    seg: SampledLine | null;
    E: number[];
    each: number;
    keys: Array<{ s: number; l: number; e: number }>;
    drawn: number;
    initialLen: number;
    height: number;
    crystalX: number;
    crystalY: number;
    crystalR: number;
  }>({
    seg: null,
    E: [0],
    each: 12,
    keys: [],
    drawn: -1,
    initialLen: 260,
    height: 4000,
    crystalX: 600,
    crystalY: 3900,
    crystalR: 18,
  });

  useEffect(() => {
    const scopeEl = mainRef.current;
    const svgEl = svgRef.current;
    const shPath = shPathRef.current;
    const sdPath = sdPathRef.current;
    const tpPath = tpPathRef.current;
    const crystalGroup = crystalGroupRef.current;
    const crystalSh = crystalShRef.current;
    const crystalSd = crystalSdRef.current;
    const crystalTp = crystalTpRef.current;
    const dotGlowEl = dotGlowRef.current;
    const dotEl = dotRef.current;
    if (
      !scopeEl ||
      !svgEl ||
      !shPath ||
      !sdPath ||
      !tpPath ||
      !crystalGroup ||
      !crystalSh ||
      !crystalSd ||
      !crystalTp ||
      !dotGlowEl ||
      !dotEl
    ) {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rebuildRoute = () => {
      const vw = Math.max(scopeEl.clientWidth || window.innerWidth, 320);
      const vh = Math.max(window.innerHeight, 1);
      const H = Math.max(scopeEl.scrollHeight, 1200);
      const isMobile = vw < 640;
      const isDesktop = vw >= 1024;

      const w = isMobile ? 12 : isDesktop ? clamp(vw * 0.017, 20, 24) : 17;
      const wHero = isMobile ? 16 : isDesktop ? 28 : 22;
      const xL = isMobile ? 18 : isDesktop ? 42 : 30;
      const xR = vw - xL;
      const startY = isMobile ? 60 : 66;

      const hero = getRelBox(scopeEl, 'hero');
      const about = getRelBox(scopeEl, 'about');
      const skills = getRelBox(scopeEl, 'skills');
      const credentials = getRelBox(scopeEl, 'credentials');
      const experience = getRelBox(scopeEl, 'experience');
      const projects = getRelBox(scopeEl, 'projects');
      const architecture = getRelBox(scopeEl, 'architecture');
      const contact = getRelBox(scopeEl, 'contact');
      const footerMarquee = getRelBox(scopeEl, 'footer-marquee');

      const knots: Knot[] = [[xL, startY, 90, wHero]];
      const rawKeys: Array<[number, number]> = [];
      let curX = xL;
      let curY = startY;

      const pushStraight = (nextY: number, width = w) => {
        if (nextY > curY + 4) {
          knots.push([curX, nextY, 90, width]);
          curY = nextY;
        }
      };

      const pushAcross = (toX: number, y: number, rad: number, width = w) => {
        const dir = toX > curX ? 1 : -1;
        const r = Math.max(18, Math.min(rad, Math.abs(toX - curX) / 2 - 4));
        const yEntry = Math.max(curY + 8, y - r);
        const yMid = yEntry + r;

        knots.push([curX, yEntry, 90, width]);
        knots.push([curX + r * dir, yMid, dir > 0 ? 0 : 180, width]);
        if (Math.abs(toX - curX) > r * 2 + 10) {
          knots.push([toX - r * dir, yMid, dir > 0 ? 0 : 180, width]);
        }
        knots.push([toX, yMid + r, 90, width]);
        curX = toX;
        curY = yMid + r;
      };

      const pushCircularKnot = (
        cx: number,
        cy: number,
        r: number,
        side: 1 | -1,
        width = w,
      ) => {
        const h = (deg: number) => (side > 0 ? deg : (540 - deg) % 360);
        const kx = (v: number) => cx + v * r * side;
        const ky = (v: number) => cy + v * r;

        if (Math.abs(cx - curX) > 6) {
          pushAcross(cx, Math.max(curY + r * 0.8, ky(-1.75)), r * 0.75, width);
        }
        knots.push(
          [kx(0), ky(-1.25), 90, width, 0.45, 0.45],
          [kx(0), ky(0.68), 90, width],
          [kx(-0.5), ky(1.18), h(180), width, 0.5, 0.42],
          [kx(-1), ky(0.12), 270, width, 0.42],
          [kx(0), ky(-1), h(0), width],
          [kx(1), ky(0), 90, width],
          [kx(0.25), ky(1.25), 90, width, 0.45, 0.4],
        );
        curX = kx(0.25);
        curY = ky(1.25);
      };

      const pushSpiralCoil = (
        edgeX: number,
        yTop: number,
        yBottom: number,
        amp: number,
        inwardDir: 1 | -1,
        width = w,
      ) => {
        const span = Math.max(yBottom - yTop, 160);
        const loops = 2;
        for (let i = 0; i < loops; i++) {
          const t0 = yTop + (span * i) / loops;
          const segH = span / loops;
          knots.push(
            [edgeX + inwardDir * amp * 0.95, t0 + segH * 0.28, 90 + inwardDir * 72, width, 0.48, 0.48],
            [edgeX + inwardDir * amp * 0.35, t0 + segH * 0.54, 90 - inwardDir * 82, width, 0.46, 0.46],
            [edgeX + inwardDir * amp * 0.9, t0 + segH * 0.78, 90 + inwardDir * 68, width, 0.48, 0.48],
            [edgeX, t0 + segH, 90, width, 0.45, 0.45],
          );
        }
        curX = edgeX;
        curY = yBottom;
      };

      // 1) HERO: Straight vertical down Left margin
      const heroEndY = hero ? hero.top + hero.height - 64 : 680;
      pushStraight(Math.max(curY + 120, heroEndY), wHero);
      rawKeys.push([Math.max(120, curY - vh * 0.6), knots.length - 1]);

      // 2) ABOUT: Rounded sweep Left -> Right, then Spiral S-Coil on Right margin
      if (about) {
        const rad = isMobile ? 28 : isDesktop ? 76 : 52;
        pushAcross(xR, Math.max(curY + 42, about.top + 36), rad, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);

        const spiralAmp = isMobile ? 16 : isDesktop ? 42 : 28;
        const spiralEnd = Math.max(curY + 180, about.top + about.height - 48);
        pushSpiralCoil(xR, curY + 16, spiralEnd, spiralAmp, -1, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 3) TECHNICAL STACK (#skills): Strictly straight vertical along Right edge
      if (skills) {
        const skillsEnd = Math.max(curY + 80, skills.top + skills.height - 54);
        pushStraight(skillsEnd, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 4) CREDENTIALS: Rounded sweep Right -> Left, then 360° Changing-Direction Circular Knot
      if (credentials) {
        const rad = isMobile ? 28 : isDesktop ? 76 : 52;
        pushAcross(xL, Math.max(curY + 42, credentials.top + 34), rad, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);

        const knotR = isMobile ? 16 : isDesktop ? 32 : 24;
        const knotCx = xL + knotR * 1.15;
        const knotCy = Math.max(curY + knotR * 2.2, credentials.top + credentials.height * 0.54);
        pushCircularKnot(knotCx, knotCy, knotR, 1, w);

        const credExitY = Math.max(curY + 44, credentials.top + credentials.height - 36);
        knots.push([xL, credExitY, 90, w]);
        curX = xL;
        curY = credExitY;
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 5) EXPERIENCE (#experience): Strictly straight vertical along Left edge
      if (experience) {
        const expEnd = Math.max(curY + 80, experience.top + experience.height - 56);
        pushStraight(expEnd, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 6) PROJECTS (#projects): Rounded sweep Left -> Right, then strictly straight vertical down Right edge
      if (projects) {
        const rad = isMobile ? 28 : isDesktop ? 76 : 52;
        pushAcross(xR, Math.max(curY + 42, projects.top + 34), rad, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);

        const projEnd = Math.max(curY + 80, projects.top + projects.height - 56);
        pushStraight(projEnd, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 7) ARCHITECTURE (#architecture): Rounded sweep Right -> Left, then Circular Knot + Spiral Orbit on Left
      if (architecture) {
        const rad = isMobile ? 28 : isDesktop ? 76 : 52;
        pushAcross(xL, Math.max(curY + 42, architecture.top + 34), rad, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);

        const knotR = isMobile ? 16 : isDesktop ? 32 : 24;
        const knotCx = xL + knotR * 1.15;
        const knotCy = Math.max(curY + knotR * 2.2, architecture.top + architecture.height * 0.44);
        pushCircularKnot(knotCx, knotCy, knotR, 1, w);

        const realignY = curY + 40;
        knots.push([xL, realignY, 90, w]);
        curX = xL;
        curY = realignY;

        const archEnd = Math.max(curY + 140, architecture.top + architecture.height - 48);
        pushSpiralCoil(xL, curY + 12, archEnd, isMobile ? 16 : isDesktop ? 38 : 26, 1, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // 8) CONTACT (#contact) -> FOOTER MARQUEE CRYSTAL DIAMOND FINALE
      if (contact) {
        const rad = isMobile ? 28 : isDesktop ? 76 : 52;
        pushAcross(xR, Math.max(curY + 42, contact.top + 34), rad, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);

        const contactBottomY = Math.max(curY + 80, contact.top + contact.height - 32);
        pushStraight(contactBottomY, w);
        rawKeys.push([curY - vh * 0.6, knots.length - 1]);
      }

      // Continue straight past the contact section into the footer and sweep center onto the Marquee Crystal Diamond
      const crystalX = vw * 0.5;
      const crystalY = footerMarquee ? footerMarquee.top : H - 96;
      const crystalR = isMobile ? 12 : isDesktop ? 19 : 15;
      const bridgeY = Math.max(curY + 34, crystalY - (isMobile ? 42 : 66));

      pushAcross(crystalX, bridgeY, isMobile ? 24 : 52, w);
      pushStraight(Math.max(curY + 18, crystalY), w * 0.72);

      // Update SVG polygon points for the terminal Crimson Diamond Crystal matching the marquee crystal style
      const diamondPts = (cx: number, cy: number, r: number) =>
        `${n1(cx)},${n1(cy - r)} ${n1(cx + r)},${n1(cy)} ${n1(cx)},${n1(cy + r)} ${n1(cx - r)},${n1(cy)}`;

      crystalSh.setAttribute('points', diamondPts(crystalX + w * 0.14, crystalY + w * 0.22, crystalR));
      crystalSd.setAttribute('points', diamondPts(crystalX, crystalY + w * 0.13, crystalR));
      crystalTp.setAttribute('points', diamondPts(crystalX, crystalY, crystalR));

      const cs = buildCurves(knots);
      const seg = sampleCurves(cs, 5);

      const each = 12;
      const numSamples = Math.ceil(seg.L / each);
      const E: number[] = [0];
      let eAcc = 0;
      let prevPt = pointAt(seg, 0);
      for (let i = 1; i <= numSamples; i++) {
        const nextPt = pointAt(seg, Math.min(seg.L, i * each));
        eAcc += Math.max(
          nextPt.y - prevPt.y,
          Math.hypot(nextPt.x - prevPt.x, nextPt.y - prevPt.y) * 0.52,
        );
        E.push(eAcc);
        prevPt = nextPt;
      }

      const effortAt = (len: number) => {
        const p = clamp(len / each, 0, E.length - 1.000001);
        const idx = p | 0;
        return lerp(E[idx], E[idx + 1], p - idx);
      };

      const initialLen = Math.min(seg.L * 0.1, Math.max(180, vh * 0.34));
      const keyPairs: Array<[number, number]> = [[0, initialLen]];

      rawKeys.forEach(([scrollPos, knotIdx]) => {
        const len = seg.at[knotIdx];
        if (len !== undefined) {
          keyPairs.push([scrollPos, len]);
        }
      });

      const docMax = Math.max(document.documentElement.scrollHeight - vh, 1);
      keyPairs.push([docMax, seg.L]);

      let prevS = -1e9;
      const keys = keyPairs.map((pair, j) => {
        const sVal = clamp(
          Math.max(pair[0], prevS + 6),
          0,
          docMax - (keyPairs.length - 1 - j) * 6,
        );
        prevS = sVal;
        return {
          s: sVal,
          l: pair[1],
          e: effortAt(pair[1]),
        };
      });

      svgEl.setAttribute('viewBox', `0 0 ${vw} ${H}`);
      svgEl.style.height = `${H}px`;

      engineRef.current = {
        seg,
        E,
        each,
        keys,
        drawn: -1,
        initialLen,
        height: H,
        crystalX,
        crystalY,
        crystalR,
      };
    };

    const reachLength = (scrollY: number): number => {
      const { keys, E, each, seg } = engineRef.current;
      if (!seg || !keys.length) return 0;
      if (scrollY <= keys[0].s) return keys[0].l;
      const last = keys[keys.length - 1];
      if (scrollY >= last.s) return seg.L;

      let i = 1;
      for (; i < keys.length; i++) {
        if (scrollY <= keys[i].s) break;
      }
      const a = keys[i - 1];
      const b = keys[i];
      const eTarget = lerp(a.e, b.e, (scrollY - a.s) / Math.max(b.s - a.s, 1));

      let lo = 0;
      let hi = E.length - 1;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        if (E[m] <= eTarget) lo = m;
        else hi = m;
      }
      const t = (eTarget - E[lo]) / (E[hi] - E[lo] || 1);
      return clamp((lo + t) * each, a.l, b.l);
    };

    const syncStream = (): number => {
      const st = engineRef.current;
      const seg = st.seg;
      if (!seg || seg.L < 1) return window.innerHeight;

      const scopeRect = scopeEl.getBoundingClientRect();
      const scrollY = window.scrollY;
      const L = prefersReduced ? seg.L : clamp(reachLength(scrollY), 0, seg.L);
      const dockedAtCrystal = L >= seg.L - 8;

      if (Math.abs(L - st.drawn) > 0.25) {
        st.drawn = L;
        const round = !dockedAtCrystal;
        const end = L;

        shPath.setAttribute('d', buildRibbonStrip(seg, 0, end, 0.14, 0.22, round));
        sdPath.setAttribute('d', buildRibbonStrip(seg, 0, end, 0, 0.13, round));
        tpPath.setAttribute('d', buildRibbonStrip(seg, 0, end, 0, 0, round));
      }

      // Reveal crystal diamond cleanly as ribbon docks at the marquee border
      const crystalProg = prefersReduced
        ? 1
        : clamp((L - (seg.L - 28)) / 24, 0, 1);
      crystalGroup.style.opacity = String(n1(crystalProg));
      crystalGroup.style.transform = `scale(${n1(lerp(0.6, 1, crystalProg))})`;
      crystalGroup.style.transformOrigin = `${st.crystalX}px ${st.crystalY}px`;

      const head = pointAt(seg, L);
      if (L < 2) {
        dotEl.style.opacity = '0';
        dotGlowEl.style.opacity = '0';
      } else if (dockedAtCrystal || prefersReduced) {
        // Park white dot prominently centered inside the crimson diamond crystal!
        dotEl.setAttribute('cx', String(n1(st.crystalX)));
        dotEl.setAttribute('cy', String(n1(st.crystalY)));
        dotEl.setAttribute('r', String(n1(st.crystalR * 0.28)));
        dotEl.style.opacity = '1';

        dotGlowEl.setAttribute('cx', String(n1(st.crystalX)));
        dotGlowEl.setAttribute('cy', String(n1(st.crystalY)));
        dotGlowEl.setAttribute('r', String(n1(st.crystalR * 0.62)));
        dotGlowEl.style.opacity = '0.35';
      } else {
        dotEl.setAttribute('cx', String(n1(head.x)));
        dotEl.setAttribute('cy', String(n1(head.y)));
        dotEl.setAttribute('r', String(n1(head.w * 0.18)));
        dotEl.style.opacity = '1';
        dotGlowEl.style.opacity = '0';
      }

      if (reachedEndStateRef.current !== dockedAtCrystal) {
        reachedEndStateRef.current = dockedAtCrystal;
        onReachEndRef.current?.(dockedAtCrystal);
      }

      return scopeRect.top + head.y;
    };

    rebuildRoute();
    syncStream();
    syncRef.current = syncStream;

    const ro = new ResizeObserver(() => {
      rebuildRoute();
      syncStream();
    });
    ro.observe(scopeEl);

    return () => {
      syncRef.current = null;
      ro.disconnect();
    };
  }, [mainRef, syncRef, refreshKey]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-[5] overflow-hidden"
    >
      <svg
        ref={svgRef}
        className="block w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <path ref={shPathRef} fill="rgba(0, 0, 0, 0.45)" />
        <path ref={sdPathRef} fill="#880B24" />
        <path ref={tpPathRef} fill="#DC143C" />

        {/* Terminal Crimson Crystal Diamond aligned to Marquee Seam */}
        <g ref={crystalGroupRef} style={{ opacity: 0 }}>
          <polygon ref={crystalShRef} fill="rgba(0, 0, 0, 0.5)" />
          <polygon ref={crystalSdRef} fill="#880B24" />
          <polygon ref={crystalTpRef} fill="#DC143C" />
        </g>

        {/* Soft white glow halo inside diamond + crisp center white droplet dot */}
        <circle ref={dotGlowRef} fill="#FFFFFF" style={{ opacity: 0 }} />
        <circle ref={dotRef} fill="#FFFFFF" style={{ opacity: 0 }} />
      </svg>
    </div>
  );
}
