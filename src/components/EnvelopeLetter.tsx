import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Feather, RotateCcw } from 'lucide-react';
import { SEALED_LETTER } from '../data/messages';
import { audioEngine } from '../utils/audioEngine';
import { burstSparklePop } from '../utils/celebration';
import { WaxSeal } from './WaxSeal';

export function EnvelopeLetter() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    audioEngine.playSealBreak();
    burstSparklePop(0.5, 0.5);
    setOpened(true);
  };

  const handleReset = () => {
    setOpened(false);
  };

  return (
    <section
      id="letter"
      className="relative flex min-h-[92vh] w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Subtle section aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,158,0.16)_0%,rgba(255,185,168,0.08)_45%,transparent_72%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 text-center"
      >
        <p className="mb-3 font-mono text-[11px] tracking-[0.28em] uppercase text-[#f6d08a]/85">
          Chapter I · Sealed With Care
        </p>
        <h2 className="font-display text-3xl font-normal text-[#fff7f2] sm:text-5xl">
          A Letter for <span className="text-rose-gold italic">Jaspreet</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm font-light text-[#f4eae2]/72 sm:text-base">
          {opened
            ? 'Take your time — this note was written for your quiet moments.'
            : 'Tap the wax seal below to break it open and read your birthday letter.'}
        </p>
      </motion.div>

      <div className="relative flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -16 }}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[16/10] w-full max-w-[520px] cursor-pointer rounded-2xl border border-[#ffe0a3]/38 bg-gradient-to-br from-[#473035] via-[#342226] to-[#23171a] p-1 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85),0_0_44px_-14px_rgba(242,190,107,0.3)]"
              aria-label="Break wax seal and open Jaspreet's birthday letter"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-[#f9d5e3]/12">
                {/* Envelope diagonal folds */}
                <svg
                  viewBox="0 0 520 325"
                  className="absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5e3e40" />
                      <stop offset="100%" stopColor="#352225" />
                    </linearGradient>
                    <linearGradient id="envGoldLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ffe0a3" stopOpacity="0.14" />
                      <stop offset="50%" stopColor="#ffe0a3" stopOpacity="0.72" />
                      <stop offset="100%" stopColor="#ffe0a3" stopOpacity="0.14" />
                    </linearGradient>
                  </defs>
                  {/* Side folds */}
                  <polygon points="0,0 260,175 0,325" fill="#2f1f22" fillOpacity="0.78" />
                  <polygon points="520,0 260,175 520,325" fill="#291b1e" fillOpacity="0.82" />
                  {/* Bottom fold */}
                  <polygon points="0,325 260,152 520,325" fill="#3a2628" />
                  <line x1="0" y1="325" x2="260" y2="152" stroke="url(#envGoldLine)" strokeWidth="1" />
                  <line x1="520" y1="325" x2="260" y2="152" stroke="url(#envGoldLine)" strokeWidth="1" />
                  {/* Top flap */}
                  <polygon points="0,0 520,0 260,192" fill="url(#envFlap)" />
                  <polyline
                    points="0,0 260,192 520,0"
                    fill="none"
                    stroke="url(#envGoldLine)"
                    strokeWidth="1.4"
                  />
                </svg>

                {/* Recipient address label */}
                <div className="pointer-events-none absolute top-5 left-6 text-left">
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#f6d08a]/70">
                    For
                  </p>
                  <p className="font-script text-2xl text-[#fff7f2]/90 sm:text-3xl">Jaspreet</p>
                </div>

                {/* Pulsing Wax Seal Center */}
                <div className="absolute top-[57%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div
                    aria-hidden="true"
                    className="halo-pulse absolute inset-[-16px] rounded-full bg-[radial-gradient(circle,rgba(246,166,193,0.42)_0%,transparent_72%)]"
                  />
                  <WaxSeal
                    size={86}
                    className="relative drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-5 text-center">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#f6d08a]/30 bg-[#140920]/70 px-4 py-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#f6d08a]">
                    Tap seal to open
                  </span>
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 42, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full overflow-hidden rounded-3xl border border-[#e7c79a]/40 bg-gradient-to-b from-[#fff8f0] via-[#fdf3e8] to-[#f8e9dc] px-7 py-10 text-[#2b1a2e] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8),0_0_50px_-14px_rgba(246,208,138,0.28)] sm:px-12 sm:py-14"
            >
              {/* Delicate gold corner flourishes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-2xl border border-[#c79a56]/25"
              />

              <div className="relative z-10">
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-[#8f6041]">
                    <Feather className="h-3.5 w-3.5" />
                    {SEALED_LETTER.dateLabel}
                  </div>
                  <WaxSeal size={42} className="opacity-90" />
                </div>

                <h3 className="font-script text-4xl text-[#7a2a54] sm:text-5xl">
                  {SEALED_LETTER.salutation}
                </h3>

                <div className="mt-6 space-y-5 font-serif text-lg leading-[1.78] text-[#321e35] sm:text-[1.22rem]">
                  {SEALED_LETTER.paragraphs.map((para, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.15 + idx * 0.14 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#c79a56]/25 pt-7 sm:flex-row sm:items-end"
                >
                  <div>
                    <p className="font-serif text-base italic text-[#6d4558]">
                      {SEALED_LETTER.closing}
                    </p>
                    <p className="mt-1 font-script text-3xl text-[#7a2a54]">
                      {SEALED_LETTER.signature}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#7a2a54]/25 bg-[#7a2a54]/8 px-4 py-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[#6e244c] transition hover:bg-[#7a2a54]/16"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Fold Letter
                  </button>
                </motion.div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
