import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Shuffle, Sparkles, Star, X } from 'lucide-react';
import {
  FINAL_UNLOCKED_MESSAGE,
  HIDDEN_WISHES,
  SURPRISE_WISHES,
  type HiddenWish,
} from '../data/messages';
import { audioEngine } from '../utils/audioEngine';
import { burstGiftConfetti, burstSparklePop } from '../utils/celebration';

export function HiddenMessages() {
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [activeWish, setActiveWish] = useState<HiddenWish | null>(null);
  const [showFinal, setShowFinal] = useState(false);
  const [randomWish, setRandomWish] = useState<string | null>(null);
  const [lastRandomIdx, setLastRandomIdx] = useState<number>(-1);

  const allFound = discovered.length === HIDDEN_WISHES.length;

  const handleSelectWish = (wish: HiddenWish) => {
    audioEngine.playStarReveal();
    burstSparklePop(wish.x / 100, 0.52);
    setActiveWish(wish);

    setDiscovered((prev) => {
      if (prev.includes(wish.id)) return prev;
      const next = [...prev, wish.id];
      if (next.length === HIDDEN_WISHES.length) {
        window.setTimeout(() => {
          setShowFinal(true);
          audioEngine.playCelebrationFanfare();
          burstGiftConfetti();
        }, 420);
      }
      return next;
    });
  };

  const handleSurpriseMe = () => {
    audioEngine.playStarReveal();
    let idx = Math.floor(Math.random() * SURPRISE_WISHES.length);
    if (SURPRISE_WISHES.length > 1 && idx === lastRandomIdx) {
      idx = (idx + 1) % SURPRISE_WISHES.length;
    }
    setLastRandomIdx(idx);
    setRandomWish(SURPRISE_WISHES[idx]);
    burstSparklePop(0.5, 0.65);
  };

  // Build SVG constellation lines linking discovered wishes in discovery order
  const lineSegments = discovered.slice(1).map((id, i) => {
    const prev = HIDDEN_WISHES.find((w) => w.id === discovered[i]);
    const curr = HIDDEN_WISHES.find((w) => w.id === id);
    if (!prev || !curr) return null;
    return { key: `${prev.id}-${curr.id}`, x1: prev.x, y1: prev.y, x2: curr.x, y2: curr.y };
  });

  return (
    <section
      id="wishes"
      className="relative flex min-h-[96vh] w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-10 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#f6a6c1]">
          Chapter III · Hidden Constellation
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          Secret <span className="text-rose-gold italic">Stars &amp; Hearts</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm font-light text-[#f4eae2]/74 sm:text-base">
          Tap each glowing star or heart to uncover hidden wishes and weave a constellation. Discover all {HIDDEN_WISHES.length} to unlock a special final message.
        </p>

        {/* Progress Pill */}
        <div className="glass-panel mt-5 inline-flex items-center gap-3 rounded-full px-5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {HIDDEN_WISHES.map((w) => (
              <span
                key={w.id}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  discovered.includes(w.id)
                    ? 'scale-110 bg-[#f6d08a] shadow-[0_0_8px_#f6d08a]'
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#f6d08a]">
            {discovered.length} / {HIDDEN_WISHES.length} found
          </span>
        </div>
      </motion.div>

      {/* Interactive Constellation Map */}
      <div className="glass-panel relative h-[360px] w-full max-w-4xl overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_40%,rgba(68,33,108,0.45)_0%,rgba(16,8,28,0.88)_100%)] sm:h-[420px]">
        {/* Connected constellation lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {lineSegments.map((seg) =>
            seg ? (
              <motion.line
                key={seg.key}
                x1={seg.x1}
                y1={seg.y1}
                x2={seg.x2}
                y2={seg.y2}
                stroke="rgba(246,208,138,0.48)"
                strokeWidth="0.28"
                strokeDasharray="1.2 1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7 }}
              />
            ) : null,
          )}
        </svg>

        {/* Subtle label when untouched */}
        {discovered.length === 0 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-5 text-center">
            <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#f4eae2]/55">
              Tap any glowing emblem to reveal its secret
            </span>
          </div>
        )}

        {/* Clickable Stars & Hearts */}
        {HIDDEN_WISHES.map((wish, idx) => {
          const isFound = discovered.includes(wish.id);
          const isActive = activeWish?.id === wish.id;
          return (
            <motion.button
              key={wish.id}
              type="button"
              onClick={() => handleSelectWish(wish)}
              aria-label={`${isFound ? 'Re-read' : 'Reveal'} hidden wish: ${wish.label}`}
              style={{ left: `${wish.x}%`, top: `${wish.y}%` }}
              animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
              transition={{ duration: 4 + (idx % 3) * 0.9, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.24 }}
              whileTap={{ scale: 0.92 }}
              className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus-visible:outline-none"
            >
              {/* Ambient halo */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 rounded-full transition-all duration-500 ${
                  isFound
                    ? 'scale-125 bg-[radial-gradient(circle,rgba(246,208,138,0.42)_0%,transparent_72%)]'
                    : 'bg-[radial-gradient(circle,rgba(246,166,193,0.38)_0%,transparent_70%)] group-hover:scale-150'
                }`}
              />
              <span
                className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 sm:h-12 sm:w-12 ${
                  isActive
                    ? 'border-[#fff3cf] bg-[#f6d08a]/35 text-[#fff7e6] shadow-[0_0_24px_rgba(246,208,138,0.8)]'
                    : isFound
                      ? 'border-[#f6d08a]/65 bg-[#f6d08a]/20 text-[#f6d08a] shadow-[0_0_18px_rgba(246,208,138,0.42)]'
                      : 'border-[#f9d5e3]/45 bg-[#2a1641]/75 text-[#f9d5e3] shadow-[0_0_16px_rgba(246,166,193,0.38)] hover:border-[#f6d08a]'
                }`}
              >
                {wish.icon === 'star' ? (
                  <Star className={`h-4 w-4 sm:h-5 sm:w-5 ${isFound ? 'fill-[#f6d08a]' : ''}`} />
                ) : (
                  <Heart className={`h-4 w-4 sm:h-5 sm:w-5 ${isFound ? 'fill-[#f6a6c1]' : ''}`} />
                )}
              </span>
            </motion.button>
          );
        })}

        {/* Floating Revealed Message Drawer inside the sky */}
        <AnimatePresence>
          {activeWish && (
            <motion.div
              key={activeWish.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-gold absolute right-4 bottom-4 left-4 z-20 mx-auto max-w-lg rounded-2xl p-5 text-left sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#f6d08a]">
                    {activeWish.label}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-[#fff7f2]">
                    {activeWish.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWish(null)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#f4eae2]/70 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close message card"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2.5 font-serif text-base leading-relaxed text-[#f4eae2]/92 sm:text-lg">
                {activeWish.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Special Unlocked Final Message */}
      <AnimatePresence>
        {(showFinal || allFound) && (
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-gold mt-8 w-full max-w-2xl rounded-3xl px-7 py-9 text-center sm:px-10"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] uppercase text-[#f6d08a]">
              <Sparkles className="h-3.5 w-3.5" />
              {FINAL_UNLOCKED_MESSAGE.eyebrow}
              <Sparkles className="h-3.5 w-3.5" />
            </p>
            <h3 className="text-rose-gold mt-3 font-display text-2xl sm:text-4xl">
              {FINAL_UNLOCKED_MESSAGE.title}
            </h3>
            <p className="mt-4 font-serif text-lg leading-relaxed text-[#fff7f2]/92 sm:text-xl">
              {FINAL_UNLOCKED_MESSAGE.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Random Wish Generator ("Surprise Me") */}
      <div className="mt-12 flex w-full max-w-xl flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="btn-glow inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#fff7f2]"
          >
            <Shuffle className="h-4 w-4 text-[#f6d08a]" />
            Surprise Me With a Wish
          </button>
          {!allFound && (
            <button
              type="button"
              onClick={() => {
                setDiscovered(HIDDEN_WISHES.map((w) => w.id));
                setShowFinal(true);
                audioEngine.playCelebrationFanfare();
                burstGiftConfetti();
              }}
              className="btn-subtle inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f4eae2]/80"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f6a6c1]" />
              Reveal Final Message
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {randomWish && (
            <motion.blockquote
              key={randomWish}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="glass-panel mt-6 rounded-2xl px-6 py-5 font-serif text-lg italic text-[#f9d5e3] sm:text-xl"
            >
              “{randomWish}”
            </motion.blockquote>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
