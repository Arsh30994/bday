import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { GIFT_KEEPSAKE } from '../data/messages';
import { audioEngine } from '../utils/audioEngine';
import { burstGiftConfetti } from '../utils/celebration';

interface GiftBoxSurpriseProps {
  onOpenGift?: () => void;
}

export function GiftBoxSurprise({ onOpenGift }: GiftBoxSurpriseProps) {
  const [opened, setOpened] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (opened) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 16, rotateY: px * 20 });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  const handleUnwrap = () => {
    if (opened) return;
    setOpened(true);
    setTilt({ rotateX: 0, rotateY: 0 });
    audioEngine.playGiftOpen();
    burstGiftConfetti();
    onOpenGift?.();
  };

  const handleRewrap = () => {
    setOpened(false);
  };

  return (
    <section
      id="gift"
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,158,0.16)_0%,rgba(204,184,242,0.08)_45%,transparent_72%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#c4b5fd]">
          Chapter II · Birthday Surprise
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          Unwrap Your <span className="text-champagne italic">Gift</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light text-[#f4eae2]/72 sm:text-base">
          {opened
            ? 'A tiny box filled with golden wishes, just for you.'
            : 'Click the lavender gift box to untie the ribbon and reveal your surprise.'}
        </p>
      </motion.div>

      <div className="relative flex w-full max-w-3xl flex-col items-center">
        {/* 3D Interactive Gift Stage */}
        <div
          className="relative flex h-[280px] w-full max-w-[340px] items-end justify-center [perspective:1100px] sm:h-[310px]"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          {/* Ground shadow */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 h-8 w-56 rounded-full bg-black/55 blur-xl"
          />

          {/* Floating Keepsake Heart emerging on open */}
          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.4 }}
                animate={{ opacity: 1, y: -120, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.5 }}
                transition={{ duration: 0.85, delay: 0.22, type: 'spring', stiffness: 120, damping: 14 }}
                className="pointer-events-none absolute bottom-20 z-30 flex flex-col items-center"
              >
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#f6d08a]/55 bg-[radial-gradient(circle_at_35%_30%,rgba(255,247,232,0.5),rgba(246,166,193,0.42)_48%,rgba(124,58,237,0.35)_100%)] shadow-[0_0_50px_rgba(246,208,138,0.55),0_0_80px_rgba(246,166,193,0.35)] backdrop-blur-md">
                  <Heart className="h-11 w-11 fill-[#f9d5e3] text-[#fff7e6] drop-shadow-[0_0_12px_rgba(255,247,230,0.8)]" />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-4 flex items-center justify-center"
                >
                  <Sparkles className="absolute -top-1 left-4 h-4 w-4 text-[#f6d08a]" />
                  <Sparkles className="absolute right-3 -bottom-1 h-3.5 w-3.5 text-[#f9d5e3]" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clickable 3D Gift Box */}
          <motion.button
            type="button"
            onClick={handleUnwrap}
            aria-label={opened ? 'Gift box is open' : 'Open birthday gift box for Jaspreet'}
            animate={{
              rotateX: tilt.rotateX,
              rotateY: opened ? -12 : tilt.rotateY || -8,
              y: opened ? 12 : [0, -8, 0],
            }}
            transition={
              opened
                ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
                : { y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }, rotateX: { duration: 0.2 }, rotateY: { duration: 0.2 } }
            }
            className="group relative h-[180px] w-[200px] cursor-pointer [transform-style:preserve-3d] focus-visible:outline-none sm:h-[196px] sm:w-[220px]"
          >
            {/* Inner glow when opened */}
            <AnimatePresence>
              {opened && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1.25 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 h-28 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,208,138,0.85)_0%,rgba(246,166,193,0.4)_48%,transparent_75%)] blur-md"
                />
              )}
            </AnimatePresence>

            {/* Box Base */}
            <div className="relative h-[136px] w-full translate-y-[44px] overflow-hidden rounded-b-xl border border-[#ffe0a3]/35 bg-gradient-to-br from-[#b496de] via-[#8462b0] to-[#4e356e] shadow-[0_24px_45px_-12px_rgba(0,0,0,0.78),inset_0_2px_10px_rgba(255,250,240,0.28)] sm:h-[148px]">
              {/* Vertical Champagne Satin Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#d49a47] via-[#ffe6b0] to-[#d49a47] shadow-[0_0_16px_rgba(246,208,138,0.35)]" />
              {/* Subtle highlight sheen */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/20" />
              {/* Right shadow edge for 3D depth */}
              <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/25 to-transparent" />
            </div>

            {/* Box Lid (lifts & tilts away smoothly on open) */}
            <motion.div
              animate={
                opened
                  ? { y: -110, x: 58, rotateZ: 34, opacity: 0.15, scale: 0.9 }
                  : { y: 0, x: 0, rotateZ: 0, opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-[12px] left-[-10px] z-20 h-[44px] w-[220px] rounded-lg border border-[#ffe0a3]/48 bg-gradient-to-br from-[#c6abf0] via-[#916cc2] to-[#5a3c80] shadow-[0_14px_28px_-8px_rgba(0,0,0,0.65),inset_0_2px_8px_rgba(255,250,240,0.34)] sm:w-[240px]"
            >
              {/* Lid Ribbon */}
              <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#d49a47] via-[#ffe6b0] to-[#d49a47]" />

              {/* Satin Ribbon Bow */}
              <div className="absolute -top-8 left-1/2 flex -translate-x-1/2 items-end justify-center transition-transform duration-300 group-hover:-translate-y-1">
                <span className="h-9 w-10 -rotate-28 rounded-[50%_50%_50%_10%] border-4 border-[#f6d08a] bg-gradient-to-br from-[#ffe8b8]/85 to-[#c98b3e]/70 shadow-[0_6px_14px_rgba(0,0,0,0.35)]" />
                <span className="-ml-2 h-5 w-5 rounded-full bg-gradient-to-br from-[#fff2cf] to-[#cf9342] shadow-md" />
                <span className="-ml-2 h-9 w-10 rotate-28 rounded-[50%_50%_10%_50%] border-4 border-[#f6d08a] bg-gradient-to-bl from-[#ffe8b8]/85 to-[#c98b3e]/70 shadow-[0_6px_14px_rgba(0,0,0,0.35)]" />
              </div>
            </motion.div>
          </motion.button>
        </div>

        {/* Action Button */}
        {!opened && (
          <motion.button
            type="button"
            onClick={handleUnwrap}
            whileTap={{ scale: 0.97 }}
            className="btn-glow mt-8 inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#fff7f2]"
          >
            <Gift className="h-4 w-4 text-[#f6d08a]" />
            Open Gift Box
          </motion.button>
        )}

        {/* Revealed Personalized Card */}
        <AnimatePresence>
          {opened && (
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel-gold mt-8 w-full max-w-xl rounded-3xl px-7 py-9 text-center sm:px-10 sm:py-10"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-[#f6d08a]/30 bg-[#f6d08a]/10 px-4 py-1 font-mono text-[10px] tracking-[0.24em] uppercase text-[#f6d08a]">
                <Sparkles className="h-3 w-3" />
                {GIFT_KEEPSAKE.badge}
              </p>
              <h3 className="mt-4 font-display text-2xl text-[#fff7f2] sm:text-3xl">
                {GIFT_KEEPSAKE.title}
              </h3>
              <p className="mt-4 font-serif text-lg leading-relaxed text-[#f4eae2]/90 sm:text-xl">
                {GIFT_KEEPSAKE.message}
              </p>
              <p className="mt-5 font-script text-2xl text-[#f6a6c1]">
                {GIFT_KEEPSAKE.footnote}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playGiftOpen();
                    burstGiftConfetti();
                  }}
                  className="btn-glow inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#fff7f2]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#f6d08a]" />
                  More Confetti
                </button>
                <button
                  type="button"
                  onClick={handleRewrap}
                  className="btn-subtle inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f4eae2]/85"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Unwrap
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
