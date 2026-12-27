import { useEffect, useRef } from 'react';

export function DotGlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Pre-generate Fibonacci sphere points (zero allocations in draw loop)
    const numPoints = 480;
    const pts: Array<{ x: number; y: number; z: number; bright: boolean }> = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      pts.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        bright: i % 9 === 0,
      });
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let frameId = 0;
    let angle = 0.6;
    const tilt = 0.34;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.66;
      const cy = height * 1.18;
      const R = Math.min(width * 0.62, height * 1.38);

      // Warm crimson atmospheric halo behind globe horizon
      const halo = ctx.createRadialGradient(cx, cy - R * 0.35, R * 0.1, cx, cy, R * 1.25);
      halo.addColorStop(0, 'rgba(239, 68, 68, 0.38)');
      halo.addColorStop(0.55, 'rgba(153, 27, 27, 0.18)');
      halo.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (let i = 0; i < numPoints; i++) {
        const p = pts[i];
        // Rotate around Y
        const x1 = p.x * cosA - p.z * sinA;
        const z1 = p.x * sinA + p.z * cosA;
        // Tilt around X
        const y2 = p.y * cosTilt - z1 * sinTilt;
        const z2 = p.y * sinTilt + z1 * cosTilt;

        if (z2 < -0.15) continue;

        const sx = cx + x1 * R;
        const sy = cy - y2 * R;
        if (sy < -10 || sy > height + 10) continue;

        const depth = Math.max(0, Math.min(1, (z2 + 0.15) / 1.15));
        const r = (p.bright ? 2.1 : 1.45) * (0.65 + depth * 0.6);
        const alpha = (p.bright ? 0.95 : 0.72) * (0.2 + depth * 0.8);

        ctx.fillStyle = p.bright
          ? `rgba(255, 160, 140, ${alpha.toFixed(2)})`
          : `rgba(239, 68, 68, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        angle += 0.0045;
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
