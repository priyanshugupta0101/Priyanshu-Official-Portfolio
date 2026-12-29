import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/soundFx';

type ToolVariant = 'logo-text' | 'logo-only' | 'text-only';
type ToolTone = 'light' | 'dark' | 'crimson';

interface ToolItem {
  id: string;
  name: string;
  variant: ToolVariant;
  tone: ToolTone;
  renderIcon?: () => ReactNode;
}

const TOOL_ITEMS: ToolItem[] = [
  {
    id: 'vscode',
    name: 'VS Code',
    variant: 'logo-text',
    tone: 'dark',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M17.6 2.2 7.5 11.4 3.4 8.3 1.8 9.2v5.6l1.6.9 4.1-3.1 10.1 9.2 4.6-2.2V4.4L17.6 2.2Zm-.2 14.3-6.1-4.5 6.1-4.5v9Z"
        />
      </svg>
    ),
  },
  {
    id: 'github',
    name: 'GitHub',
    variant: 'logo-only',
    tone: 'light',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" aria-hidden="true">
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.6 3 8.6 7.2 10 .5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.5-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v3c0 .3.2.6.7.5 4.2-1.4 7.2-5.4 7.2-10C22.5 6.2 17.8 1.5 12 1.5Z" />
      </svg>
    ),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    variant: 'logo-text',
    tone: 'crimson',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" aria-hidden="true">
        <path d="M12 3.2 22 20.5H2L12 3.2Z" />
      </svg>
    ),
  },
  {
    id: 'ai-studio',
    name: 'Google AI Studio',
    variant: 'logo-text',
    tone: 'light',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          fill="#DC143C"
          d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z"
        />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude',
    variant: 'logo-text',
    tone: 'dark',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          fill="#F97316"
          d="M12 2v7.2l5.1-5.1 1.7 1.7L13.7 11H21v2.4h-7.3l5.1 5.1-1.7 1.7L12 15v7H9.6v-7.2L4.5 20l-1.7-1.7L7.9 13H1v-2.4h6.9L2.8 5.5l1.7-1.7 5.1 5.1V2H12Z"
        />
      </svg>
    ),
  },
  {
    id: 'replit',
    name: 'Replit',
    variant: 'text-only',
    tone: 'crimson',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    variant: 'logo-only',
    tone: 'dark',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 2.8a4.2 4.2 0 0 1 3.7 2.2l3.4 2a4.2 4.2 0 0 1 1.5 5.7 4.2 4.2 0 0 1-1.5 5.7l-3.4 2a4.2 4.2 0 0 1-7.4 0l-3.4-2a4.2 4.2 0 0 1-1.5-5.7 4.2 4.2 0 0 1 1.5-5.7l3.4-2A4.2 4.2 0 0 1 12 2.8Z" />
        <circle cx="12" cy="12" r="2.8" />
      </svg>
    ),
  },
  {
    id: 'supabase',
    name: 'Supabase',
    variant: 'logo-text',
    tone: 'light',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          fill="#22C55E"
          d="M13.6 21.5c-.6.7-1.8.3-1.8-.7V13h7.8c1.4 0 2.2 1.6 1.3 2.7l-7.3 5.8ZM10.4 2.5c.6-.7 1.8-.3 1.8.7V11H4.4C3 11 2.2 9.4 3.1 8.3l7.3-5.8Z"
        />
      </svg>
    ),
  },
  {
    id: 'lovable',
    name: 'Lovable',
    variant: 'text-only',
    tone: 'dark',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    variant: 'logo-text',
    tone: 'crimson',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M12 2v20M5 6l7 5 7-5M5 18l7-5 7 5M5 6v12M19 6v12" />
      </svg>
    ),
  },
  {
    id: 'onspace',
    name: 'OnSpace AI',
    variant: 'text-only',
    tone: 'light',
  },
  {
    id: 'arduino',
    name: 'Arduino IDE',
    variant: 'logo-text',
    tone: 'dark',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="#2DD4BF" strokeWidth="2.1" aria-hidden="true">
        <path d="M7.5 16a4 4 0 1 1 0-8c2.2 0 3.5 2 4.5 4 1-2 2.3-4 4.5-4a4 4 0 1 1 0 8c-2.2 0-3.5-2-4.5-4-1 2-2.3 4-4.5 4Z" />
      </svg>
    ),
  },
  {
    id: 'canva',
    name: 'Canva',
    variant: 'logo-only',
    tone: 'crimson',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="rgba(255,255,255,0.16)" stroke="currentColor" strokeWidth="1.8" />
        <path
          fill="currentColor"
          d="M15.4 14.3c-.7.9-1.8 1.5-3.1 1.5-2.3 0-4-1.7-4-4s1.7-4 4-4c1.2 0 2.3.5 3 1.4l-1.5 1.1c-.4-.5-1-.8-1.5-.8-1.2 0-2 .9-2 2.2s.8 2.2 2 2.2c.7 0 1.2-.3 1.6-.8l1.5 1.2Z"
        />
      </svg>
    ),
  },
  {
    id: 'esp32',
    name: 'ESP32',
    variant: 'text-only',
    tone: 'light',
  },
  {
    id: 'python',
    name: 'Python',
    variant: 'logo-only',
    tone: 'dark',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          fill="#38BDF8"
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2h3.9v.7H6.4S3.7 6.2 3.7 10.4s2.3 4 2.3 4h1.4v-2s-.1-2.3 2.2-2.3h4s2.1 0 2.1-2V4.3S16 2 11.9 2Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
        />
        <path
          fill="#FACC15"
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2H12v-.7h5.6s2.7.3 2.7-3.9-2.3-4-2.3-4h-1.4v2s.1 2.3-2.2 2.3h-4s-2.1 0-2.1 2v3.8S8 22 12.1 22Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
        />
      </svg>
    ),
  },
  {
    id: 'matlab',
    name: 'MATLAB Simulink',
    variant: 'text-only',
    tone: 'crimson',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    variant: 'logo-only',
    tone: 'light',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" />
        <path
          fill="#0A0A0D"
          d="M11 16.4c0 1.5-.9 2.3-2.2 2.3-1 0-1.7-.5-2-1.2l1.2-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-5.1H11v5Zm6.6-.4c0 1.6-1.2 2.7-3 2.7-1.5 0-2.5-.7-3-1.7l1.3-.8c.3.6.9 1.1 1.7 1.1.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3 0-1.5 1.1-2.6 2.8-2.6 1.2 0 2.1.4 2.7 1.5l-1.3.8c-.3-.5-.7-.8-1.4-.8-.6 0-1 .4-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.7.7 2.5 1.4 2.5 3.1Z"
        />
      </svg>
    ),
  },
  {
    id: 'repeat-vision',
    name: 'Repeat Vision',
    variant: 'text-only',
    tone: 'dark',
  },
  {
    id: 'cpp',
    name: 'C / C++',
    variant: 'text-only',
    tone: 'light',
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    variant: 'text-only',
    tone: 'crimson',
  },
  {
    id: 'java',
    name: 'Java',
    variant: 'text-only',
    tone: 'dark',
  },
  {
    id: 'excel',
    name: 'Excel',
    variant: 'text-only',
    tone: 'light',
  },
];

// 2D Convex Rigid-Body Physics Solver (chamfered rectangles, SAT, clipped contacts, warm-starting)
const DT = 1 / 120;
const ROUNDS = 12;
const GRIP = 0.5;
const SLOP = 0.5;

type Vec2 = [number, number];

class RigidBlock {
  local: Vec2[];
  p: Vec2[];
  im: number;
  ii: number;
  x = 0;
  y = 0;
  a = 0;
  vx = 0;
  vy = 0;
  va = 0;
  r: number;
  w = 0;
  h = 0;
  at = 0;
  met = false;
  ox = 0;
  oy = 0;
  oa = 0;
  d = 0;
  el: HTMLElement | null = null;

  constructor(points: Vec2[], mass: number, inertia: number) {
    this.local = points;
    this.p = points.map(() => [0, 0]);
    this.im = mass ? 1 / mass : 0;
    this.ii = mass ? 1 / inertia : 0;
    this.r = Math.max(...points.map((q) => Math.hypot(q[0], q[1])));
  }

  place() {
    const c = Math.cos(this.a);
    const s = Math.sin(this.a);
    for (let i = 0; i < this.p.length; i++) {
      const q = this.local[i];
      this.p[i][0] = this.x + q[0] * c - q[1] * s;
      this.p[i][1] = this.y + q[0] * s + q[1] * c;
    }
  }
}

interface Contact {
  A: RigidBlock;
  B: RigidBlock;
  x: number;
  y: number;
  nx: number;
  ny: number;
  gap: number;
  pn: number;
  pt: number;
  mn?: number;
  mt?: number;
  push?: number;
}

function makeWall(w: number, h: number, x: number, y: number): RigidBlock {
  const b = new RigidBlock(
    [
      [-w / 2, -h / 2],
      [w / 2, -h / 2],
      [w / 2, h / 2],
      [-w / 2, h / 2],
    ],
    0,
    0,
  );
  b.x = x;
  b.y = y;
  b.place();
  return b;
}

function findDeepestFace(A: RigidBlock, B: RigidBlock) {
  let best = -1e9;
  let at = 0;
  let nx = 0;
  let ny = 0;
  const P = A.p;
  const Q = B.p;

  for (let i = 0; i < P.length; i++) {
    const a = P[i];
    const b = P[(i + 1) % P.length];
    let x = b[1] - a[1];
    let y = a[0] - b[0];
    const l = Math.hypot(x, y) || 1;
    x /= l;
    y /= l;

    let low = 1e9;
    for (let j = 0; j < Q.length; j++) {
      const d = x * (Q[j][0] - a[0]) + y * (Q[j][1] - a[1]);
      if (d < low) low = d;
    }

    if (low > best) {
      best = low;
      at = i;
      nx = x;
      ny = y;
      if (best > 0) break;
    }
  }
  return { gap: best, i: at, x: nx, y: ny };
}

function collideBlocks(A: RigidBlock, B: RigidBlock, out: Contact[]) {
  const f = findDeepestFace(A, B);
  if (f.gap > 0) return;
  const g = findDeepestFace(B, A);
  if (g.gap > 0) return;

  const flip = g.gap > f.gap + 0.4;
  const R = flip ? B : A;
  const I = flip ? A : B;
  const h = flip ? g : f;
  const n = R.p.length;
  const m = I.p.length;
  const a = R.p[h.i];
  const b = R.p[(h.i + 1) % n];

  let low = 1e9;
  let k = 0;
  for (let i = 0; i < m; i++) {
    const u = I.p[i];
    const v = I.p[(i + 1) % m];
    const lEdge = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1;
    const d = ((v[1] - u[1]) * h.x + (u[0] - v[0]) * h.y) / lEdge;
    if (d < low) {
      low = d;
      k = i;
    }
  }

  const p = I.p[k].slice() as Vec2;
  const q = I.p[(k + 1) % m].slice() as Vec2;
  let tx = b[0] - a[0];
  let ty = b[1] - a[1];
  const l = Math.hypot(tx, ty) || 1;
  tx /= l;
  ty /= l;

  const s0 = (p[0] - a[0]) * tx + (p[1] - a[1]) * ty;
  const s1 = (q[0] - a[0]) * tx + (q[1] - a[1]) * ty;

  const pairs: Array<[Vec2, number, number, Vec2]> = [
    [p, s0, s1, q],
    [q, s1, s0, p],
  ];

  for (const [w, s, o, z] of pairs) {
    if ((s < 0 && o < 0) || (s > l && o > l)) continue;
    const c = Math.min(l, Math.max(0, s));
    const t = s === o ? 0 : (c - s) / (o - s);
    const X = w[0] + (z[0] - w[0]) * t;
    const Y = w[1] + (z[1] - w[1]) * t;
    const gap = (X - a[0]) * h.x + (Y - a[1]) * h.y;
    if (gap > 0) continue;
    out.push({
      A,
      B,
      x: X,
      y: Y,
      nx: flip ? -h.x : h.x,
      ny: flip ? -h.y : h.y,
      gap,
      pn: 0,
      pt: 0,
    });
  }
}

class ToolPileSimulation {
  host: HTMLElement;
  list: HTMLElement;
  items: HTMLElement[];
  blocks: RigidBlock[] = [];
  still: RigidBlock[] = [];
  hits: Contact[] = [];
  W = 0;
  H = 0;
  G = 3000;
  t = 0;
  tick = 0;
  last = 0;
  over = 0;
  slow = 0;
  fade = 0;
  rest = 0;
  on = false;
  held: {
    b: RigidBlock;
    x: number;
    y: number;
    px: number;
    py: number;
  } | null = null;

  private air = 80;
  private help = 200;
  private lastImpactAt = new WeakMap<RigidBlock, number>();

  constructor(host: HTMLElement, list: HTMLElement) {
    this.host = host;
    this.list = list;
    this.items = Array.from(list.children) as HTMLElement[];
  }

  private foot() {
    return this.W < 900 ? 18 : 26;
  }

  size() {
    this.W = this.host.clientWidth;
    this.H = this.host.clientHeight;
    const T = 1200;
    this.still = [
      makeWall(this.W * 5, T, this.W / 2, this.H - this.foot() + T / 2),
      makeWall(T, this.H * 6, -T / 2, this.H / 2),
      makeWall(T, this.H * 6, this.W + T / 2, this.H / 2),
    ];
    this.wake();
  }

  wake() {
    this.rest = 0;
    this.fade = 0;
  }

  start() {
    this.list.classList.add('is-live');
    this.size();
    const W = this.W;
    const small = W < 900;
    this.G = small ? 2100 : 3000;
    this.t = 0;
    this.tick = 0;
    this.last = 0;
    this.over = 0;
    this.hits = [];
    this.lastImpactAt = new WeakMap<RigidBlock, number>();
    this.on = true;
    this.wake();

    const top = Math.max(0, this.H - window.innerHeight) - 90;
    this.blocks = this.items.map((el, i) => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const c = Math.min(w, h) * 0.14;
      const X = w / 2;
      const Y = h / 2;
      const m = Math.max(1, w * h);
      const b = new RigidBlock(
        [
          [-X + c, -Y],
          [X - c, -Y],
          [X, -Y + c],
          [X, Y - c],
          [X - c, Y],
          [-X + c, Y],
          [-X, Y - c],
          [-X, -Y + c],
        ],
        m,
        (m * (w * w + h * h)) / 12,
      );

      const u = (i * 0.618 + 0.22) % 1;
      b.el = el;
      b.w = X;
      b.h = Y;
      b.x = W * (0.12 + 0.76 * u);
      b.y = top - b.r;
      b.a = (((i * 0.37) % 1) - 0.5) * 0.5;
      b.va = (((i * 0.53) % 1) - 0.5) * 2;
      b.vx = (((i * 0.71) % 1) - 0.5) * 160;
      b.at = i * (small ? 0.075 : 0.085);
      b.place();
      return b;
    });

    this.show();
  }

  private pull() {
    const h = this.held;
    if (!h) return;
    const b = h.b;
    const c = Math.cos(b.a);
    const s = Math.sin(b.a);
    const rx = h.x * c - h.y * s;
    const ry = h.x * s + h.y * c;
    const k = 0.3;
    const X = ((h.px - b.x - rx) * 15 - (b.vx - b.va * ry)) * k;
    const Y = ((h.py - b.y - ry) * 15 - (b.vy + b.va * rx)) * k;
    const m = 1 / (b.im + (rx * rx + ry * ry) * b.ii);
    b.vx += X * m * b.im;
    b.vy += Y * m * b.im;
    b.va += (rx * Y - ry * X) * m * b.ii;
  }

  shove(x: number, y: number, vx: number, vy: number) {
    const v = Math.min(1500, Math.hypot(vx, vy));
    const R = 16;
    if (v < 40) return;
    this.wake();

    for (const b of this.blocks) {
      if (Math.hypot(b.x - x, b.y - y) > b.r + R) continue;
      let best = -1e9;
      let nx = 0;
      let ny = 0;
      for (let i = 0; i < b.p.length; i++) {
        const a = b.p[i];
        const q = b.p[(i + 1) % b.p.length];
        const X = q[1] - a[1];
        const Y = a[0] - q[0];
        const l = Math.hypot(X, Y) || 1;
        const d = ((x - a[0]) * X + (y - a[1]) * Y) / l;
        if (d > best) {
          best = d;
          nx = X / l;
          ny = Y / l;
        }
      }
      if (best > R) continue;
      const k = v / Math.max(1, Math.hypot(vx, vy));
      const rx = x - b.x;
      const ry = y - b.y;
      const w = (vx * k - b.vx + b.va * ry) * -nx + (vy * k - b.vy - b.va * rx) * -ny;
      if (w <= 0) continue;
      const c = rx * -ny - ry * -nx;
      const P = (w * 0.8) / (b.im + c * c * b.ii);
      b.vx -= nx * P * b.im;
      b.vy -= ny * P * b.im;
      b.va += c * P * b.ii;
    }
  }

  step() {
    const live = this.blocks.filter((b) => b.at <= this.t);
    const all = live.concat(this.still);
    const hits: Contact[] = [];
    const G = this.G;
    this.t += DT;

    for (const b of live) {
      b.vy += G * DT;
      const v = Math.hypot(b.vx, b.vy);
      if (v > 2600) {
        b.vx *= 2600 / v;
        b.vy *= 2600 / v;
      }
      const c = Math.cos(b.a);
      b.va -=
        (b.met ? (c > 0.35 || v < 40 ? 0 : Math.sin(b.a) * this.help) : Math.sin(b.a) * this.air) *
        DT;
      b.met = false;
      b.va = Math.max(-16, Math.min(16, b.va * 0.9985));
    }

    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const A = all[i];
        const B = all[j];
        if (!A.im && !B.im) continue;
        if (A.im && B.im && Math.hypot(A.x - B.x, A.y - B.y) > A.r + B.r) continue;
        collideBlocks(A, B, hits);
      }
    }

    const applyHit = (c: Contact, x: number, y: number) => {
      const { A, B } = c;
      A.vx -= x * A.im;
      A.vy -= y * A.im;
      A.va -= ((c.x - A.x) * y - (c.y - A.y) * x) * A.ii;
      B.vx += x * B.im;
      B.vy += y * B.im;
      B.va += ((c.x - B.x) * y - (c.y - B.y) * x) * B.ii;
    };

    for (const c of hits) {
      for (const o of this.hits) {
        if (o.A === c.A && o.B === c.B && Math.abs(o.x - c.x) + Math.abs(o.y - c.y) < 5) {
          c.pn = o.pn;
          c.pt = o.pt;
          break;
        }
      }
      const { A, B } = c;
      const ax = c.x - A.x;
      const ay = c.y - A.y;
      const bx = c.x - B.x;
      const by = c.y - B.y;
      const tx = -c.ny;
      const ty = c.nx;
      const an = ax * c.ny - ay * c.nx;
      const bn = bx * c.ny - by * c.nx;
      const at = ax * ty - ay * tx;
      const bt = bx * ty - by * tx;

      c.mn = 1 / (A.im + B.im + an * an * A.ii + bn * bn * B.ii);
      c.mt = 1 / (A.im + B.im + at * at * A.ii + bt * bt * B.ii);
      const relN =
        (B.vx - B.va * by - A.vx + A.va * ay) * c.nx +
        (B.vy + B.va * bx - A.vy - A.va * ax) * c.ny;
      c.push =
        Math.min(260, (Math.max(0, -c.gap - SLOP) * 0.16) / DT) +
        (relN < -260 ? -relN * 0.16 : 0);

      // Synchronized collision audio on fresh, real impacts only
      const impactSpeed = -relN;
      if (impactSpeed > 185) {
        const isFloor = !A.im || !B.im;
        const dyn = A.im ? A : B;
        const nowMs = performance.now();
        const prevMs = this.lastImpactAt.get(dyn) ?? 0;
        if (nowMs - prevMs > 78) {
          this.lastImpactAt.set(dyn, nowMs);
          const intensity = Math.min(1, (impactSpeed - 140) / 1150);
          const sizeFactor = Math.min(1, (dyn.w * dyn.h) / 5200);
          const pan = (c.x / Math.max(1, this.W) - 0.5) * 1.4;
          soundEngine.playBlockImpact(intensity, isFloor, sizeFactor, pan);
        }
      }

      applyHit(c, c.pn * c.nx + c.pt * tx, c.pn * c.ny + c.pt * ty);
    }

    if (this.held) this.pull();

    for (let r = 0; r < ROUNDS; r++) {
      for (const c of hits) {
        const { A, B } = c;
        const ax = c.x - A.x;
        const ay = c.y - A.y;
        const bx = c.x - B.x;
        const by = c.y - B.y;
        const tx = -c.ny;
        const ty = c.nx;

        let x = B.vx - B.va * by - A.vx + A.va * ay;
        let y = B.vy + B.va * bx - A.vy - A.va * ax;
        const n0 = c.pn;
        c.pn = Math.max(0, n0 + (c.mn ?? 0) * ((c.push ?? 0) - x * c.nx - y * c.ny));
        applyHit(c, (c.pn - n0) * c.nx, (c.pn - n0) * c.ny);

        x = B.vx - B.va * by - A.vx + A.va * ay;
        y = B.vy + B.va * bx - A.vy - A.va * ax;
        const t0 = c.pt;
        const m = GRIP * c.pn;
        c.pt = Math.max(-m, Math.min(m, t0 - (c.mt ?? 0) * (x * tx + y * ty)));
        applyHit(c, (c.pt - t0) * tx, (c.pt - t0) * ty);
      }
    }

    this.hits = hits;
    for (const c of hits) {
      c.A.met = true;
      c.B.met = true;
    }

    let fast = 0;
    for (const b of live) {
      b.x += b.vx * DT;
      b.y += b.vy * DT;
      b.a += b.va * DT;
      b.place();
      fast = Math.max(fast, Math.abs(b.vx), Math.abs(b.vy), Math.abs(b.va) * 40);
    }

    this.slow = fast < 120 && !this.held ? this.slow + 1 : 0;
    const drag = this.slow > 60 ? 0.9 : fast < 30 && !this.held ? 0.97 : 1;
    if (drag < 1) {
      for (const b of live) {
        b.vx *= drag;
        b.vy *= drag;
        b.va *= drag;
      }
    }

    this.rest = fast < 12 && live.length === this.blocks.length && !this.held ? this.rest + 1 : 0;

    if (++this.tick % 60 === 0) {
      let moved = this.held || live.length < this.blocks.length ? 1e9 : 0;
      for (const b of live) {
        moved = Math.max(
          moved,
          Math.abs(b.x - b.ox),
          Math.abs(b.y - b.oy),
          Math.abs(b.a - b.oa) * b.r,
        );
        b.ox = b.x;
        b.oy = b.y;
        b.oa = b.a;
      }
      if (moved < 0.5) this.rest = 60;
      else if (moved < 14 && !this.fade) this.fade = 1;
    }
  }

  show() {
    for (const b of this.blocks) {
      if (!b.el) continue;
      const c = Math.cos(b.a);
      const s = Math.sin(b.a);
      if (!b.d) {
        b.d = parseFloat(getComputedStyle(b.el).getPropertyValue('--deep')) || 8;
      }
      const d = b.d;
      b.el.style.transform = `translate(${(b.x - b.w).toFixed(1)}px,${(b.y - b.h).toFixed(1)}px) rotate(${b.a.toFixed(4)}rad)`;
      b.el.style.setProperty('--sx', `${(d * s).toFixed(1)}px`);
      b.el.style.setProperty('--sy', `${(d * c).toFixed(1)}px`);
    }
  }

  frame(now: number) {
    if (!this.on) return;
    let d = this.last ? Math.min(0.05, (now - this.last) / 1000) : DT * 2;
    this.last = now;
    if (this.rest > 50) {
      this.last = 0;
      return;
    }
    if (this.fade) {
      this.fade -= d / 1.5;
      if (this.fade <= 0) {
        this.wake();
        this.rest = 60;
        return;
      }
      d *= this.fade;
    }
    this.over = Math.min(6 * DT, this.over + d);
    while (this.over >= DT) {
      this.step();
      this.over -= DT;
    }
    this.show();
  }
}

export function ToolsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const floorRef = useRef<HTMLSpanElement | null>(null);
  const simRef = useRef<ToolPileSimulation | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [muted, setMuted] = useState(() => soundEngine.isMuted());

  useEffect(() => soundEngine.subscribe(setMuted), []);

  const handleReplayDrop = useCallback(() => {
    soundEngine.unlock();
    if (simRef.current && !reducedMotion) {
      simRef.current.start();
    }
  }, [reducedMotion]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const host = sectionRef.current;
    const list = listRef.current;
    const floor = floorRef.current;
    if (!host || !list || !floor || reducedMotion) return;

    const sim = new ToolPileSimulation(host, list);
    simRef.current = sim;
    list.classList.add('is-live');

    let inView = false;
    let rafId = 0;
    let was: [number, number, number] | null = null;

    const spot = (e: PointerEvent): [number, number] => {
      const r = host.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    const onPointerMove = (e: PointerEvent) => {
      const q = spot(e);
      const t = e.timeStamp;
      if (sim.held && e.pointerType === 'mouse' && !(e.buttons & 1)) {
        sim.held = null;
      }
      if (sim.held) {
        sim.held.px = q[0];
        sim.held.py = Math.min(q[1], sim.H - 12);
        sim.wake();
      } else if (
        e.pointerType === 'mouse' &&
        sim.on &&
        was &&
        t - was[2] < 80 &&
        t > was[2]
      ) {
        sim.shove(
          q[0],
          q[1],
          ((q[0] - was[0]) / (t - was[2])) * 1000,
          ((q[1] - was[1]) / (t - was[2])) * 1000,
        );
      }
      was = [q[0], q[1], t];
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest('li');
      const block = sim.blocks.find((b) => b.el === el);
      if (!block || !sim.on || !el) return;

      const q = spot(e);
      const c = Math.cos(-block.a);
      const s = Math.sin(-block.a);
      const X = q[0] - block.x;
      const Y = q[1] - block.y;
      sim.held = {
        b: block,
        x: X * c - Y * s,
        y: X * s + Y * c,
        px: q[0],
        py: q[1],
      };
      sim.wake();
      sim.last = 0;
      soundEngine.unlock();
      soundEngine.playBlockGrab((block.x / Math.max(1, sim.W) - 0.5) * 1.2);
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already released
      }
      if (e.pointerType === 'mouse') e.preventDefault();
    };

    const releasePointer = () => {
      sim.held = null;
    };

    host.addEventListener('pointermove', onPointerMove);
    list.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', releasePointer, true);
    window.addEventListener('pointercancel', releasePointer, true);
    window.addEventListener('lostpointercapture', releasePointer, true);

    const floorObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.isIntersecting && !sim.on) {
          sim.start();
        }
      },
      { threshold: 0 },
    );
    floorObserver.observe(floor);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        inView = Boolean(entry?.isIntersecting);
        if (!inView) sim.last = 0;
      },
      { rootMargin: '120px 0px 120px 0px' },
    );
    viewObserver.observe(host);

    const ro = new ResizeObserver(() => {
      if (!sim.on) return;
      if (sim.W !== host.clientWidth || sim.H !== host.clientHeight) {
        const first = sim.blocks[0];
        if (first && first.el && Math.abs(first.el.offsetHeight - 2 * first.h) > 1) {
          sim.start();
        } else {
          sim.size();
        }
      }
    });
    ro.observe(host);

    const loop = (now: number) => {
      if (inView && sim.on) {
        sim.frame(now);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      floorObserver.disconnect();
      viewObserver.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      list.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', releasePointer, true);
      window.removeEventListener('pointercancel', releasePointer, true);
      window.removeEventListener('lostpointercapture', releasePointer, true);
      list.classList.remove('is-live');
      simRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <section
      id="tools"
      ref={sectionRef}
      aria-labelledby="tools-heading"
      className={`tools-section relative overflow-hidden border-t border-[#DC143C]/25 bg-[#120408] pt-24 lg:pt-28 ${
        reducedMotion ? 'pb-20' : 'min-h-[680px] pb-[430px] sm:min-h-[760px] sm:pb-[490px]'
      }`}
    >
      {/* Subtle studio crimson floor vignette matching the portfolio atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 96%, rgba(220,20,60,0.22) 0%, rgba(120,10,30,0.08) 52%, transparent 80%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] pl-9 pr-9 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.2em] text-[#FF5C7C]">
              Daily Engineering Workbench
            </p>
            <h2
              id="tools-heading"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Tools &amp; Platforms I Build With
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Every website, storefront, AI-assisted product workflow, and ESP32 hardware
              build is shipped using these editors, AI assistants, databases, and embedded
              environments. Grab, toss, or sweep through the stack below.
            </p>
          </div>

          {!reducedMotion && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => soundEngine.toggleMute()}
                aria-label={muted ? 'Unmute block sound effects' : 'Mute block sound effects'}
                title={muted ? 'Unmute sound' : 'Mute sound'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DC143C]/45 bg-[#1D060D] text-neutral-200 transition-colors hover:border-[#DC143C] hover:text-white cursor-pointer shrink-0"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#FF5C7C]" />
                )}
              </button>
              <button
                type="button"
                onClick={handleReplayDrop}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DC143C]/45 bg-[#1D060D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#DC143C] hover:bg-[#DC143C] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Drop Tools Again</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sentinel near the floor triggers the drop animation right when scrolled into view */}
      <span
        ref={floorRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-32 left-0 h-px w-px sm:bottom-44"
      />

      <ul
        ref={listRef}
        aria-label="Tools Priyanshu uses"
        className="tools-pile relative z-20 mx-auto mt-14 flex max-w-[1280px] flex-wrap justify-center gap-x-3 gap-y-5 pl-9 pr-9 sm:gap-x-4 sm:gap-y-6 sm:pl-16 sm:pr-16 lg:pl-20 lg:pr-20"
      >
        {TOOL_ITEMS.map((tool) => {
          const isLogoOnly = tool.variant === 'logo-only';
          const isBoth = tool.variant === 'logo-text';
          return (
            <li
              key={tool.id}
              aria-label={isLogoOnly ? tool.name : undefined}
              className={`tool-block tool-tone-${tool.tone} ${
                isLogoOnly ? 'tool-logo' : isBoth ? 'tool-word tool-both' : 'tool-word'
              }`}
            >
              {tool.renderIcon && (
                <span className="tool-icon">{tool.renderIcon()}</span>
              )}
              {!isLogoOnly && <span>{tool.name}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
