import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  trail: Array<{ x: number; y: number }>;
}

interface FireworksCanvasProps {
  triggerKey: number;
}

const COLORS = ['#ffb9a8', '#ffd6cf', '#ccb8f2', '#ffe0a3', '#fff9f0', '#f2be6b', '#f4a4ba'];

export function FireworksCanvas({ triggerKey }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (triggerKey === 0) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const spawnBurst = (cx: number, cy: number) => {
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const secondary = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = window.innerWidth < 640 ? 38 : 56;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
        const speed = 1.6 + Math.random() * 4.4;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.011,
          color: i % 3 === 0 ? secondary : baseColor,
          size: 1.8 + Math.random() * 2,
          trail: [],
        });
      }
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    const timers: number[] = [
      window.setTimeout(() => spawnBurst(w * 0.28, h * 0.28), 0),
      window.setTimeout(() => spawnBurst(w * 0.72, h * 0.24), 280),
      window.setTimeout(() => spawnBurst(w * 0.5, h * 0.22), 620),
      window.setTimeout(() => spawnBurst(w * 0.36, h * 0.36), 1080),
      window.setTimeout(() => spawnBurst(w * 0.66, h * 0.34), 1420),
      window.setTimeout(() => spawnBurst(w * 0.5, h * 0.26), 1850),
    ];

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const list = particlesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy *= 0.982;
        p.vy += 0.042;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          list.splice(i, 1);
          continue;
        }

        // Draw trail
        if (p.trail.length > 1) {
          ctx.save();
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.42;
          ctx.lineWidth = p.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t++) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.stroke();
          ctx.restore();
        }

        // Draw glowing spark
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (list.length > 0 || timers.length > 0) {
        rafRef.current = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener('resize', resize);
    rafRef.current = window.requestAnimationFrame(animate);

    const stopCleanup = window.setTimeout(() => {
      timers.length = 0;
    }, 2000);

    return () => {
      window.removeEventListener('resize', resize);
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(stopCleanup);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      particlesRef.current = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
