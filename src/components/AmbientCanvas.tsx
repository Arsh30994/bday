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

interface Star {
  x: number;
  y: number;
  radius: number;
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

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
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
    const petalCount = reducedMotion ? 0 : isMobile ? 16 : 28;
    const starCount = isMobile ? 38 : 72;
    const heartCount = reducedMotion ? 0 : isMobile ? 6 : 10;

    const petalColors = [
      'rgba(246, 166, 193, 0.72)',
      'rgba(249, 213, 227, 0.65)',
      'rgba(229, 196, 255, 0.5)',
      'rgba(255, 240, 232, 0.58)',
    ];

    const starColors = ['#fff7e6', '#f6d08a', '#f9d5e3', '#c4b5fd'];

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6,
      speedY: 0.35 + Math.random() * 0.65,
      speedX: (Math.random() - 0.5) * 0.35,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.32 + Math.random() * 0.45,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.45,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.015 + Math.random() * 0.03,
      color: starColors[Math.floor(Math.random() * starColors.length)],
    }));

    const hearts: FloatingHeart[] = Array.from({ length: heartCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 5 + Math.random() * 6,
      speedY: 0.22 + Math.random() * 0.32,
      driftPhase: Math.random() * Math.PI * 2,
      alpha: 0.12 + Math.random() * 0.18,
      color: Math.random() > 0.5 ? '#f6a6c1' : '#c4b5fd',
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

      // Stars
      for (const s of stars) {
        const twinkle = reducedMotion ? 0.65 : 0.35 + 0.65 * Math.sin(time * s.twinkleSpeed + s.twinklePhase);
        ctx.save();
        ctx.globalAlpha = Math.max(0.1, twinkle * 0.8);
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = s.radius > 1.5 ? 6 : 0;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating translucent hearts
      for (const h of hearts) {
        h.y -= h.speedY;
        const drift = Math.sin(time * 0.012 + h.driftPhase) * 0.32;
        h.x += drift;
        if (h.y < -20) {
          h.y = height + 20;
          h.x = Math.random() * width;
        }
        drawHeart(h.x, h.y, h.size, h.color, h.alpha);
      }

      // Falling sakura/rose petals
      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time * 0.016 + p.swayPhase) * 0.42;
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
