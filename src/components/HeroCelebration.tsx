import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Gift, Heart, Mail, Sparkles } from 'lucide-react';

interface HeroCelebrationProps {
  onCelebrate: () => void;
}

const BALLOONS = [
  { left: '7%', top: '24%', size: 54, delay: 0, duration: 7.4, color: 'rgba(246,166,193,0.28)', glow: 'rgba(246,166,193,0.35)' },
  { left: '14%', top: '62%', size: 42, delay: 1.4, duration: 8.2, color: 'rgba(196,181,253,0.24)', glow: 'rgba(196,181,253,0.3)' },
  { left: '84%', top: '22%', size: 58, delay: 0.7, duration: 7.8, color: 'rgba(246,208,138,0.22)', glow: 'rgba(246,208,138,0.28)' },
  { left: '90%', top: '58%', size: 46, delay: 2.1, duration: 8.6, color: 'rgba(246,166,193,0.24)', glow: 'rgba(246,166,193,0.32)' },
];

export function HeroCelebration({ onCelebrate }: HeroCelebrationProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-5 pt-24 pb-20 sm:px-8"
    >
      {/* Parallax sakura midnight sky */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <img
          src="/images/sakura-hero.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(28,12,48,0.28)_0%,rgba(18,9,29,0.72)_68%,rgba(14,7,23,0.96)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#12091d] via-[#12091d]/75 to-transparent" />
      </motion.div>

      {/* Floating translucent glass balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BALLOONS.map((b, i) => (
          <div
            key={i}
            className="balloon-drift absolute hidden sm:block"
            style={{
              left: b.left,
              top: b.top,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          >
            <div
              className="relative rounded-[50%_50%_48%_48%/46%_46%_54%_54%] border border-white/25 backdrop-blur-sm"
              style={{
                width: b.size,
                height: b.size * 1.18,
                background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.48), ${b.color} 45%, rgba(20,10,36,0.2) 100%)`,
                boxShadow: `0 12px 32px ${b.glow}, inset -4px -6px 14px rgba(18,9,29,0.35)`,
              }}
            >
              <span className="absolute top-[18%] left-[22%] h-3 w-2 rotate-12 rounded-full bg-white/55 blur-[1px]" />
            </div>
            <div className="mx-auto h-16 w-[1px] bg-gradient-to-b from-[#f6d08a]/50 to-transparent" />
          </div>
        ))}
      </div>

      {/* Main hero content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="glass-panel mb-7 inline-flex items-center gap-2.5 rounded-full px-5 py-2"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#f6d08a]" />
          <span className="font-mono text-[11px] tracking-[0.26em] uppercase text-[#f9d5e3]">
            A Celebration of You
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#f6d08a]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24 }}
          className="font-script text-4xl text-[#f6d08a] drop-shadow-[0_4px_20px_rgba(246,208,138,0.4)] sm:text-6xl"
        >
          Happy Birthday,
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="text-rose-gold mt-1 font-display text-[3.4rem] leading-[1.02] font-normal tracking-[-0.02em] sm:text-7xl md:text-[6.2rem]"
        >
          Jaspreet
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="my-7 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#f6d08a]/80 to-transparent sm:w-44"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.65 }}
          className="max-w-xl font-serif text-xl leading-relaxed font-light italic text-[#fff7f2]/88 sm:text-2xl"
        >
          “May this year bloom gently with quiet magic, warm laughter, golden skies, and every wish your heart keeps close.”
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.82 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5"
        >
          <a
            href="#letter"
            className="btn-glow inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#fff7f2]"
          >
            <Mail className="h-4 w-4 text-[#f6d08a]" />
            Open Your Letter
          </a>
          <a
            href="#gift"
            className="btn-subtle inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#fff7f2]/90"
          >
            <Gift className="h-4 w-4 text-[#f6a6c1]" />
            Unwrap Gift
          </a>
          <button
            type="button"
            onClick={onCelebrate}
            className="btn-subtle inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#f6d08a]"
          >
            <Sparkles className="h-4 w-4" />
            Fireworks
          </button>
        </motion.div>

        {/* Subtle chapter teaser */}
        <motion.a
          href="#letter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.78 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-16 inline-flex flex-col items-center gap-2 text-[#f4eae2]/70 transition hover:text-[#f6d08a]"
        >
          <span className="font-mono text-[10px] tracking-[0.26em] uppercase">Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Heart className="h-3.5 w-3.5 text-[#f6a6c1]" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
