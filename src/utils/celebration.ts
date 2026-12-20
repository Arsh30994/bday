import confetti from 'canvas-confetti';

const PALETTE = ['#f6a6c1', '#f9d5e3', '#c4b5fd', '#f6d08a', '#fff7f2', '#e8b86d'];

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function burstGiftConfetti() {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 95,
    spread: 78,
    startVelocity: 42,
    origin: { x: 0.5, y: 0.58 },
    colors: PALETTE,
    ticks: 220,
    scalar: 0.95,
    zIndex: 60,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 58,
      origin: { x: 0.15, y: 0.65 },
      colors: PALETTE,
      zIndex: 60,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 58,
      origin: { x: 0.85, y: 0.65 },
      colors: PALETTE,
      zIndex: 60,
    });
  }, 180);
}

export function burstSparklePop(x = 0.5, y = 0.5) {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 24,
    origin: { x, y },
    colors: ['#f6d08a', '#f9d5e3', '#fff7f2', '#c4b5fd'],
    ticks: 130,
    scalar: 0.72,
    gravity: 0.65,
    zIndex: 60,
  });
}

export function burstCelebrationSalvo() {
  if (prefersReducedMotion()) return;
  const duration = 2200;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 62,
      spread: 52,
      origin: { x: 0, y: 0.72 },
      colors: PALETTE,
      zIndex: 60,
    });
    confetti({
      particleCount: 5,
      angle: 118,
      spread: 52,
      origin: { x: 1, y: 0.72 },
      colors: PALETTE,
      zIndex: 60,
    });
    if (Date.now() < end) {
      window.requestAnimationFrame(frame);
    }
  };
  window.requestAnimationFrame(frame);

  confetti({
    particleCount: 110,
    spread: 110,
    startVelocity: 48,
    origin: { x: 0.5, y: 0.45 },
    colors: PALETTE,
    ticks: 260,
    zIndex: 60,
  });
}
