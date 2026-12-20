import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS } from '../data/messages';
import { audioEngine } from '../utils/audioEngine';

interface FloatingChromeProps {
  visible: boolean;
  activeChapter: string;
  onCelebrate: () => void;
}

export function FloatingChrome({ visible, activeChapter, onCelebrate }: FloatingChromeProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [audio, setAudio] = useState(audioEngine.getState());

  useEffect(() => {
    return audioEngine.subscribe(setAudio);
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Top rose-gold scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-40 h-[2px] origin-left bg-gradient-to-r from-[#ffb9a8] via-[#ffe0a3] to-[#ccb8f2]"
      />

      {/* Top floating glass bar */}
      <header className="pointer-events-none fixed top-4 right-4 left-4 z-40 flex items-center justify-between gap-2 sm:top-5 sm:right-6 sm:left-6">
        <a
          href="#hero"
          className="pointer-events-auto glass-panel flex items-center gap-2 rounded-full px-3.5 py-2 text-xs tracking-[0.2em] uppercase text-[#fff7f2]/90 transition hover:border-[#f6d08a]/50"
          aria-label="Scroll back to top"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#f6d08a] shadow-[0_0_8px_#f6d08a]" />
          <span className="font-mono text-[11px] sm:text-xs">Jaspreet</span>
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          {/* Celebrate quick button */}
          <button
            type="button"
            onClick={onCelebrate}
            className="glass-panel flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs text-[#f6d08a] transition hover:border-[#f6d08a]/60 hover:bg-[#f6d08a]/12"
            aria-label="Trigger fireworks and confetti celebration"
            title="Celebrate"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Celebrate</span>
          </button>

          {/* Music control pill */}
          <div className="glass-panel flex min-h-[40px] items-center gap-1.5 rounded-full px-2 py-1.5">
            <button
              type="button"
              onClick={() => audioEngine.toggleMusic()}
              disabled={!audio.available}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#f6a6c1]/15 text-[#fff7f2] transition hover:bg-[#f6a6c1]/30 disabled:cursor-not-allowed disabled:opacity-45"
              aria-label={audio.playing ? 'Pause birthday music' : 'Play birthday music'}
              title={audio.available ? (audio.playing ? 'Pause music' : 'Play music') : 'Audio unavailable'}
            >
              {audio.playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 translate-x-[1px]" />}
            </button>

            <div className="hidden h-4 items-end gap-[2.5px] px-1 sm:flex" aria-hidden="true">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={`w-[2px] rounded-full bg-gradient-to-t from-[#f6a6c1] to-[#f6d08a] ${
                    audio.playing && !audio.muted ? 'eq-bar' : ''
                  }`}
                  style={{
                    height: audio.playing && !audio.muted ? '14px' : '4px',
                    animationDelay: `${idx * 0.16}s`,
                    opacity: audio.muted ? 0.35 : 0.9,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => audioEngine.toggleMute()}
              disabled={!audio.available}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#fff7f2]/85 transition hover:bg-white/10 hover:text-[#f6d08a] disabled:cursor-not-allowed disabled:opacity-45"
              aria-label={audio.muted ? 'Unmute audio' : 'Mute audio'}
              title={audio.muted ? 'Unmute' : 'Mute'}
            >
              {audio.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Side chapter dots (desktop/tablet) */}
      <nav
        aria-label="Birthday story chapters"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group flex items-center gap-2.5 py-0.5"
              aria-label={`Jump to ${chapter.label}`}
            >
              <span
                className={`rounded-full font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 text-[#f6d08a] opacity-100'
                    : 'translate-x-1 text-[#fff7f2]/65 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#f6d08a] shadow-[0_0_12px_rgba(246,208,138,0.85)]'
                    : 'h-1.5 w-1.5 bg-[#fff7f2]/35 group-hover:bg-[#f6a6c1]'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
