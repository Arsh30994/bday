import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayPhase: number;
  alpha: number;
  color: string;
}

interface Firefly {
  x: number;
  y: number;
  radius: number;
  driftX: number;
  driftY: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
}

interface FloatingHeart {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftPhase: number;
  alpha: number;
  color: string;
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let time = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 640;
    const petalCount = reducedMotion ? 0 : isMobile ? 16 : 30;
    const fireflyCount = isMobile ? 32 : 58;
    const heartCount = reducedMotion ? 0 : isMobile ? 6 : 9;

    // Warm peach-rose, blush peony, lavender, and cream petals
    const petalColors = [
      'rgba(255, 185, 168, 0.78)',
      'rgba(255, 214, 207, 0.72)',
      'rgba(204, 184, 242, 0.58)',
      'rgba(244, 164, 186, 0.68)',
      'rgba(255, 246, 232, 0.62)',
    ];

    // Warm golden fairy-light fireflies
    const fireflyColors = ['#ffe7b0', '#ffd07d', '#fff6dc', '#ffd1c2'];

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6.5,
      speedY: 0.34 + Math.random() * 0.6,
      speedX: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.38 + Math.random() * 0.44,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    const fireflies: Firefly[] = Array.from({ length: fireflyCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.9,
      driftX: (Math.random() - 0.5) * 0.25,
      driftY: (Math.random() - 0.5) * 0.22,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.018 + Math.random() * 0.032,
      color: fireflyColors[Math.floor(Math.random() * fireflyColors.length)],
    }));

    const hearts: FloatingHeart[] = Array.from({ length: heartCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 6,
      speedY: 0.2 + Math.random() * 0.28,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.18,
      color: Math.random() > 0.5 ? '#ffb9a8' : '#ccb8f2',
    }));

    const drawHeart = (x: number, y: number, size: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.75);
      ctx.bezierCurveTo(-s * 1.5, -s * 0.2, -s * 1.2, -s * 1.35, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 1.2, -s * 1.35, s * 1.5, -s * 0.2, 0, s * 0.75);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.75, p.size * 0.8, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.8, -p.size * 0.9, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Warm fairy-light fireflies
      for (const f of fireflies) {
        if (!reducedMotion) {
          f.x += f.driftX + Math.sin(time * 0.01 + f.twinklePhase) * 0.14;
          f.y += f.driftY;
          if (f.x < -10) f.x = width + 10;
          if (f.x > width + 10) f.x = -10;
          if (f.y < -10) f.y = height + 10;
          if (f.y > height + 10) f.y = -10;
        }
        const glow = reducedMotion ? 0.65 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * f.twinkleSpeed + f.twinklePhase));
        ctx.save();
        ctx.globalAlpha = Math.max(0.08, glow * 0.85);
        ctx.fillStyle = f.color;
        ctx.shadowColor = '#ffd07d';
        ctx.shadowBlur = f.radius * 5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating translucent hearts
      for (const h of hearts) {
        h.y -= h.speedY;
        h.x += Math.sin(time * 0.012 + h.driftPhase) * 0.3;
        if (h.y < -20) {
          h.y = height + 20;
          h.x = Math.random() * width;
        }
        drawHeart(h.x, h.y, h.size, h.color, h.alpha);
      }

      // Falling peach-rose & lavender petals
      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time * 0.016 + p.swayPhase) * 0.44;
        p.angle += p.spin;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;
        drawPetal(p);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
