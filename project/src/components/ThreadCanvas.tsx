import { useEffect, useRef } from 'react';

interface ThreadCanvasProps {
  /** delay before threads animate in (lets the preloader finish) */
  startDelay?: number;
}

interface WarpThread {
  baseX: number;
  x: number;
  vy: number;
  color: string;
  width: number;
  phase: number;
  speed: number;
}

const COLORS = ['#E6196E', '#FFA41B', '#00897B', '#FF5A4E', '#F5559B', '#26A69A'];

/**
 * "Threads in Motion" hero canvas: coloured vertical threads sway like warp
 * yarns; the pointer bends them aside, and as they settle they weave horizontal
 * weft strokes between each other, gradually forming fabric.
 */
export default function ThreadCanvas({ startDelay = 0 }: ThreadCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let threads: WarpThread[] = [];
    let raf = 0;
    let running = true;
    let startTime = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    // weft strokes already "woven", stored as completed segments
    const wefts: { y: number; x1: number; x2: number; color: string; alpha: number }[] = [];
    let weftTimer = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildThreads();
    };

    const buildThreads = () => {
      const isMobile = width < 640;
      const count = isMobile ? 14 : 26;
      const gap = width / (count + 1);
      threads = Array.from({ length: count }, (_, i) => ({
        baseX: gap * (i + 1),
        x: gap * (i + 1),
        vy: 0,
        color: COLORS[i % COLORS.length],
        width: isMobile ? 2 : 2.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.5,
      }));
      wefts.length = 0;
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const spawnWeft = (t: WarpThread, time: number) => {
      const y = ((time * 34 + t.baseX * 3) % (height + 80)) - 40;
      const neighbour = threads.find((n) => n !== t && Math.abs(n.x - t.x) < width * 0.09);
      if (!neighbour) return;
      wefts.push({
        y,
        x1: Math.min(t.x, neighbour.x),
        x2: Math.max(t.x, neighbour.x),
        color: t.color,
        alpha: 0.5,
      });
      if (wefts.length > 90) wefts.shift();
    };

    const draw = (time: number) => {
      if (!running) return;
      if (!startTime) startTime = time;
      const elapsed = (time - startTime) / 1000;
      const active = elapsed * 1000 > startDelay;

      ctx.clearRect(0, 0, width, height);

      const dt = 1 / 60;

      for (const t of threads) {
        // gentle idle sway
        const sway = reducedRef.current ? 0 : Math.sin(time / 1000 * t.speed + t.phase) * 14;
        const targetX = t.baseX + sway;

        // pointer repulsion — threads bend away like touched yarn
        if (pointer.active && !reducedRef.current) {
          const dx = t.x - pointer.x;
          const dy = pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy * 0.35);
          const influence = Math.max(0, 1 - dist / 180);
          t.vy += (dx > 0 ? 1 : -1) * influence * 260 * dt;
        }

        // spring back to base position
        t.vy += (targetX - t.x) * 6 * dt;
        t.vy *= 0.92;
        t.x += t.vy * dt * 12;
      }

      // draw woven wefts (fabric forming)
      ctx.lineCap = 'round';
      for (const w of wefts) {
        ctx.globalAlpha = w.alpha;
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w.x1, w.y);
        ctx.quadraticCurveTo((w.x1 + w.x2) / 2, w.y - 6, w.x2, w.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // draw warp threads with slight curve
      for (const t of threads) {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, 'rgba(255,247,236,0.85)');
        grad.addColorStop(1, t.color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = t.width;
        ctx.beginPath();
        ctx.moveTo(t.x, 0);
        ctx.quadraticCurveTo(t.x + t.vy * 2, height / 2, t.x, height);
        ctx.stroke();

        // occasionally cast a weft stroke between neighbours
        if (!reducedRef.current && active) {
          weftTimer += dt;
          if (weftTimer > 0.12) {
            weftTimer = 0;
            spawnWeft(t, elapsed);
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onMove);
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onMove);
    };
  }, [startDelay]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full touch-pan-y"
      aria-hidden="true"
    />
  );
}
