import confetti from 'canvas-confetti';

// Warm enchanted garden confetti: peach-blush, honey-gold, lavender, rose, ivory
const PALETTE = ['#ffb9a8', '#ffd6cf', '#ffe0a3', '#f2be6b', '#ccb8f2', '#fff9f0', '#f4a4ba'];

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
    colors: ['#ffe0a3', '#ffd6cf', '#fff9f0', '#ccb8f2'],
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
