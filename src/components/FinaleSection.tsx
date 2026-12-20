import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Music2, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';
import { WaxSeal } from './WaxSeal';

interface FinaleSectionProps {
  onReplayCelebration: () => void;
  onReopenWelcome: () => void;
}

export function FinaleSection({ onReplayCelebration, onReopenWelcome }: FinaleSectionProps) {
  const [audio, setAudio] = useState(audioEngine.getState());

  useEffect(() => {
    return audioEngine.subscribe(setAudio);
  }, []);

  return (
    <footer
      id="finale"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-20 text-center sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,210,154,0.2)_0%,rgba(255,185,168,0.12)_45%,transparent_75%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="glass-panel-gold relative w-full max-w-2xl rounded-[2.2rem] px-7 py-12 sm:px-12 sm:py-14"
      >
        <div className="mb-6 flex items-center justify-center gap-4">
          <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#f6d08a]/60 shadow-[0_0_32px_rgba(246,166,193,0.42)]">
            <img
              src="/images/memories/jaspreet-01.jpg"
              alt="Jaspreet"
              className="h-full w-full object-cover object-[50%_22%]"
            />
          </div>
          <WaxSeal size={56} className="drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]" />
        </div>

        <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-[#f6d08a]/85">
          Finale · Always Remember
        </p>

        <h2 className="text-rose-gold mt-3 font-display text-3xl font-normal sm:text-5xl">
          Here’s to You, Jaspreet
        </h2>

        <p className="mx-auto mt-5 max-w-lg font-serif text-lg leading-relaxed italic text-[#f4eae2]/90 sm:text-xl">
          “May the music stay soft, the skies stay kind, and this next trip around the sun be your brightest chapter yet.”
        </p>

        {/* Mini Music Box Visualizer Card */}
        <div className="mx-auto mt-8 flex max-w-sm items-center justify-between gap-4 rounded-2xl border border-[#ffe0a3]/18 bg-[#22171a]/68 px-5 py-3.5">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f6a6c1]/18 text-[#f6d08a]">
              <Music2 className="h-4 w-4" />
            </span>
            <div>
              <p className="font-serif text-base text-[#fff7f2]">Midnight Music Box</p>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#f4eae2]/60">
                Original Lullaby
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => audioEngine.toggleMusic()}
            disabled={!audio.available}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f6d08a]/40 bg-[#f6d08a]/15 text-[#fff7f2] transition hover:bg-[#f6d08a]/30 disabled:opacity-45"
            aria-label={audio.playing ? 'Pause music box lullaby' : 'Play music box lullaby'}
          >
            {audio.playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
          </button>
        </div>

        {/* Replay Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={onReplayCelebration}
            className="btn-glow inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-xs font-medium tracking-[0.18em] uppercase text-[#fff7f2]"
          >
            <Sparkles className="h-4 w-4 text-[#f6d08a]" />
            Replay Celebration
          </button>

          <button
            type="button"
            onClick={onReopenWelcome}
            className="btn-subtle inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#f4eae2]/85"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Re-open Welcome
          </button>
        </div>

        <p className="mt-10 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.22em] uppercase text-[#f4eae2]/55">
          Crafted with <Heart className="h-3 w-3 fill-[#f6a6c1] text-[#f6a6c1]" /> for Jaspreet’s Birthday
        </p>
      </motion.div>
    </footer>
  );
}
