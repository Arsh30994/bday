import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Flame, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { burstCelebrationSalvo } from '../utils/celebration';

interface BirthdayCakeProps {
  onAllBlown: () => void;
}

const CANDLE_COUNT = 5;

export function BirthdayCake({ onAllBlown }: BirthdayCakeProps) {
  const [lit, setLit] = useState<boolean[]>(() => Array(CANDLE_COUNT).fill(true));
  const [smokeTick, setSmokeTick] = useState<number[]>(() => Array(CANDLE_COUNT).fill(0));
  const [wishGranted, setWishGranted] = useState(false);

  const litCount = lit.filter(Boolean).length;

  const blowCandle = (idx: number) => {
    if (!lit[idx]) return;
    audioEngine.playCandleBlow();
    setLit((prev) => {
      const next = [...prev];
      next[idx] = false;
      if (next.every((v) => !v)) {
        window.setTimeout(() => {
          setWishGranted(true);
          audioEngine.playCelebrationFanfare();
          burstCelebrationSalvo();
          onAllBlown();
        }, 380);
      }
      return next;
    });
    setSmokeTick((prev) => {
      const next = [...prev];
      next[idx] += 1;
      return next;
    });
  };

  const blowAll = () => {
    if (litCount === 0) return;
    audioEngine.playCandleBlow();
    setLit(Array(CANDLE_COUNT).fill(false));
    setSmokeTick((prev) => prev.map((v) => v + 1));
    window.setTimeout(() => {
      setWishGranted(true);
      audioEngine.playCelebrationFanfare();
      burstCelebrationSalvo();
      onAllBlown();
    }, 420);
  };

  const relight = () => {
    setLit(Array(CANDLE_COUNT).fill(true));
    setWishGranted(false);
  };

  return (
    <section
      id="cake"
      className="relative flex min-h-[90vh] w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Warm candlelight aura that responds to lit candles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle, rgba(246,208,138,0.22) 0%, rgba(246,166,193,0.12) 42%, transparent 72%)',
          opacity: litCount > 0 ? 0.35 + (litCount / CANDLE_COUNT) * 0.65 : 0.2,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#f6d08a]">
          Chapter V · Make a Wish
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          Blow Out the <span className="text-rose-gold italic">Candles</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light text-[#f4eae2]/74 sm:text-base">
          {wishGranted
            ? 'Every flame has turned to starlight. May your wish come true, Jaspreet!'
            : 'Close your eyes, make a wish, and tap each glowing candle flame to blow it out.'}
        </p>
      </motion.div>

      {/* Interactive Layered Birthday Cake */}
      <div className="glass-panel relative flex w-full max-w-xl flex-col items-center rounded-[2rem] px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12">
        <div className="relative flex w-full max-w-[330px] flex-col items-center">
          {/* Row of 5 Interactive Candles */}
          <div className="relative z-20 -mb-2 flex w-[210px] items-end justify-between sm:w-[235px]">
            {lit.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => blowCandle(idx)}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} is blown out`}
                className="group relative flex h-24 w-10 cursor-pointer flex-col items-center justify-end focus-visible:outline-none"
              >
                {/* Smoke puff on blow */}
                {!isLit && smokeTick[idx] > 0 && (
                  <span
                    key={smokeTick[idx]}
                    aria-hidden="true"
                    className="smoke-puff pointer-events-none absolute top-4 left-1/2 h-5 w-5 rounded-full bg-white/45 blur-[4px]"
                  />
                )}

                {/* Flame + warm radial glow */}
                {isLit && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,220,140,0.65)_0%,rgba(246,166,193,0.22)_46%,transparent_72%)] transition-transform duration-300 group-hover:scale-125"
                    />
                    <span
                      aria-hidden="true"
                      className="flame-animate absolute top-2 left-1/2 h-8 w-4 -translate-x-1/2 rounded-[50%_50%_45%_45%/65%_65%_35%_35%] bg-gradient-to-t from-[#f59e0b] via-[#fde68a] to-[#fffbeb] shadow-[0_0_16px_rgba(253,224,71,0.85)]"
                      style={{ animationDelay: `${idx * 0.14}s` }}
                    />
                  </>
                )}

                {/* Wick */}
                <span className="h-2.5 w-[2px] rounded-full bg-[#3b232a]" />

                {/* Candle Body */}
                <span className="relative h-14 w-3.5 overflow-hidden rounded-t-sm border border-[#f6d08a]/35 bg-gradient-to-r from-[#f6d08a] via-[#fff2df] to-[#e9a8c3] shadow-md">
                  <span className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_6px,rgba(190,79,126,0.22)_6px,rgba(190,79,126,0.22)_9px)]" />
                </span>
              </button>
            ))}
          </div>

          {/* Top Tier */}
          <div className="relative z-10 h-16 w-[225px] rounded-t-2xl border border-[#fff2e6]/30 bg-gradient-to-b from-[#fff3ec] via-[#f6cfe0] to-[#d99ab8] shadow-[inset_0_4px_10px_rgba(255,255,255,0.45),0_10px_24px_rgba(0,0,0,0.28)] sm:w-[250px]">
            {/* Rose-gold drip glaze */}
            <svg
              viewBox="0 0 250 38"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-9 w-full"
            >
              <path
                d="M0,0 L250,0 L250,14 C236,14 234,28 224,28 C214,28 212,12 198,12 C184,12 182,34 170,34 C158,34 156,14 140,14 C124,14 122,26 112,26 C102,26 100,14 86,14 C72,14 70,32 58,32 C46,32 42,14 28,14 C14,14 12,22 0,18 Z"
                fill="rgba(246, 208, 138, 0.72)"
              />
            </svg>
            {/* Pearls */}
            <div className="absolute inset-x-3 bottom-2 flex justify-between" aria-hidden="true">
              {Array.from({ length: 11 }).map((_, i) => (
                <span key={i} className="h-2 w-2 rounded-full bg-[#fff7e6] shadow-sm" />
              ))}
            </div>
          </div>

          {/* Bottom Tier */}
          <div className="relative h-24 w-[280px] rounded-t-xl rounded-b-lg border border-[#e5d4ff]/25 bg-gradient-to-b from-[#cbb4f6] via-[#8b5ec4] to-[#563087] shadow-[inset_0_4px_12px_rgba(255,255,255,0.28),0_18px_36px_rgba(0,0,0,0.45)] sm:w-[310px]">
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-r from-[#f9d5e3] via-[#fff5ec] to-[#f9d5e3] opacity-90" />
            <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-script text-3xl text-[#fff7e6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
              Jaspreet
            </p>
            <div className="absolute inset-x-4 bottom-2.5 flex justify-between" aria-hidden="true">
              {Array.from({ length: 13 }).map((_, i) => (
                <span key={i} className="h-2 w-2 rounded-full bg-[#f6d08a]/90 shadow-sm" />
              ))}
            </div>
          </div>

          {/* Golden Cake Stand Plate */}
          <div className="h-4 w-[310px] rounded-full border border-[#f6d08a]/50 bg-gradient-to-r from-[#c78f42] via-[#fff0c6] to-[#c78f42] shadow-[0_14px_28px_rgba(0,0,0,0.65)] sm:w-[345px]" />
          <div className="h-5 w-24 rounded-b-xl bg-gradient-to-b from-[#a87332] to-[#5c3917] shadow-lg" />
          <div className="h-2.5 w-36 rounded-full bg-gradient-to-r from-[#b5813a] via-[#f6d08a] to-[#b5813a]" />
        </div>

        {/* Status & Controls */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {litCount > 0 ? (
            <>
              <button
                type="button"
                onClick={blowAll}
                className="btn-glow inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#fff7f2]"
              >
                <Wind className="h-4 w-4 text-[#f6d08a]" />
                Blow Out All ({litCount} left)
              </button>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#f6d08a]/80">
                <Flame className="h-3.5 w-3.5" />
                or tap each flame
              </span>
            </>
          ) : (
            <button
              type="button"
              onClick={relight}
              className="btn-subtle inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#f9d5e3]"
            >
              <RotateCcw className="h-4 w-4" />
              Relight Candles
            </button>
          )}
        </div>

        {/* Celebration Message */}
        <AnimatePresence>
          {wishGranted && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 w-full rounded-2xl border border-[#f6d08a]/40 bg-[#f6d08a]/12 px-6 py-5 text-center"
            >
              <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-[#f6d08a]">
                <Sparkles className="h-3.5 w-3.5" />
                Wish Made
                <Sparkles className="h-3.5 w-3.5" />
              </p>
              <h3 className="mt-2 font-display text-2xl text-[#fff7f2] sm:text-3xl">
                Happy Birthday, Jaspreet!
              </h3>
              <p className="mt-1.5 font-serif text-lg italic text-[#f9d5e3]">
                May every quiet hope you wished for find its way to you this year.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
