import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { WaxSeal } from './WaxSeal';

interface WelcomeGateProps {
  onEnter: () => void;
}

const HEADLINE = 'Something Special Awaits You, Jaspreet...';

export function WelcomeGate({ onEnter }: WelcomeGateProps) {
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setTypedLength(HEADLINE.length);
      return;
    }
    const interval = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= HEADLINE.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 52);

    return () => window.clearInterval(interval);
  }, []);

  const doneTyping = typedLength >= HEADLINE.length;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#1a1316] px-6 text-center"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome screen for Jaspreet's birthday experience"
    >
      {/* Enchanted fairytale garden background softly veiled */}
      <img
        src="/images/garden-backdrop.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,214,158,0.18)_0%,rgba(40,26,28,0.58)_54%,rgba(18,12,15,0.82)_100%)]"
      />

      {/* Luminous orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#ffe0a3]/22 sm:h-[460px] sm:w-[460px]"
      />
      <div
        aria-hidden="true"
        className="halo-pulse pointer-events-none absolute h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(255,204,148,0.24)_0%,rgba(204,184,242,0.1)_48%,transparent_72%)] sm:h-[320px] sm:w-[320px]"
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        {/* Wax Seal Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8"
        >
          <div
            aria-hidden="true"
            className="halo-pulse absolute inset-[-18px] rounded-full bg-[radial-gradient(circle,rgba(246,208,138,0.3)_0%,transparent_70%)]"
          />
          <WaxSeal size={96} className="relative drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] uppercase text-[#f6d08a]/85"
        >
          <Sparkles className="h-3.5 w-3.5" />
          A Private Birthday Experience
          <Sparkles className="h-3.5 w-3.5" />
        </motion.p>

        {/* Typewriter Headline */}
        <h1
          className="min-h-[3.2em] font-serif text-3xl leading-[1.22] font-light tracking-[-0.01em] text-[#fff7f2] sm:min-h-[2.4em] sm:text-5xl md:text-[3.4rem]"
          aria-label={HEADLINE}
        >
          <span className="text-rose-gold">{HEADLINE.slice(0, typedLength)}</span>
          <span
            aria-hidden="true"
            className={`ml-1 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-[#f6d08a] ${
              doneTyping ? 'animate-pulse opacity-60' : 'opacity-100'
            }`}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: doneTyping ? 0.85 : 0.45 }}
          transition={{ duration: 0.8 }}
          className="mt-4 max-w-md text-sm leading-relaxed font-light text-[#f4eae2]/80 sm:text-base"
        >
          Soft music, hidden stars, and a keepsake made just for your day.
        </motion.p>

        {/* Enter Button */}
        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="btn-glow group mt-10 flex min-h-[52px] items-center gap-3 rounded-full px-8 py-3.5 text-sm font-medium tracking-[0.16em] uppercase text-[#fff7f2]"
        >
          <span>Enter the Experience</span>
          <ArrowRight className="h-4 w-4 text-[#f6d08a] transition-transform duration-300 group-hover:translate-x-1" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#f4eae2]/65"
        >
          Audio plays gently after you enter · Mute anytime
        </motion.p>
      </div>
    </motion.div>
  );
}
