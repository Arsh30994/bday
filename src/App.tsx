import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { CHAPTERS } from './data/messages';
import { audioEngine } from './utils/audioEngine';
import { burstCelebrationSalvo, burstSparklePop } from './utils/celebration';
import { AmbientCanvas } from './components/AmbientCanvas';
import { FireworksCanvas } from './components/FireworksCanvas';
import { FloatingChrome } from './components/FloatingChrome';
import { WelcomeGate } from './components/WelcomeGate';
import { HeroCelebration } from './components/HeroCelebration';
import { EnvelopeLetter } from './components/EnvelopeLetter';
import { GiftBoxSurprise } from './components/GiftBoxSurprise';
import { HiddenMessages } from './components/HiddenMessages';
import { MemoryGallery } from './components/MemoryGallery';
import { BirthdayCake } from './components/BirthdayCake';
import { FinaleSection } from './components/FinaleSection';

export function App() {
  const [entered, setEntered] = useState(false);
  const [fireworksKey, setFireworksKey] = useState(0);
  const [activeChapter, setActiveChapter] = useState<string>('hero');

  const triggerCelebration = useCallback(() => {
    setFireworksKey((k) => k + 1);
    audioEngine.playCelebrationFanfare();
    burstCelebrationSalvo();
  }, []);

  const handleEnter = useCallback(() => {
    setEntered(true);
    audioEngine.playEnterChime();
    audioEngine.startMusic();
    window.setTimeout(() => {
      setFireworksKey((k) => k + 1);
      burstSparklePop(0.5, 0.35);
    }, 380);
  }, []);

  const handleReplayCelebration = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      triggerCelebration();
    }, 450);
  }, [triggerCelebration]);

  const handleReopenWelcome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEntered(false);
  }, []);

  // Gentle automatic background sparkle pulse at tasteful intervals once entered
  useEffect(() => {
    if (!entered) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      burstSparklePop(0.18 + Math.random() * 0.64, 0.16 + Math.random() * 0.28);
    }, 14000);

    return () => window.clearInterval(interval);
  }, [entered]);

  // Track visible chapter for side navigation indicator
  useEffect(() => {
    if (!entered) return;
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.5, 0.75] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [entered]);

  // Clean up audio engine on unmount
  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* Subtle filmic grain */}
      <div aria-hidden="true" className="grain-overlay fixed inset-0 z-0" />

      {/* GPU-smooth falling petals, twinkling stars, floating hearts */}
      <AmbientCanvas />

      {/* Triggerable fireworks canvas overlay */}
      <FireworksCanvas triggerKey={fireworksKey} />

      {/* Persistent floating chrome */}
      <FloatingChrome
        visible={entered}
        activeChapter={activeChapter}
        onCelebrate={triggerCelebration}
      />

      {/* Cinematic Opening Gate */}
      <AnimatePresence>{!entered && <WelcomeGate onEnter={handleEnter} />}</AnimatePresence>

      {/* Main Story Experience */}
      <main
        className={`relative z-20 transition-opacity duration-700 ${
          entered ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!entered}
      >
        <HeroCelebration onCelebrate={triggerCelebration} />
        <EnvelopeLetter />
        <GiftBoxSurprise onOpenGift={() => setFireworksKey((k) => k + 1)} />
        <HiddenMessages />
        <MemoryGallery />
        <BirthdayCake onAllBlown={() => setFireworksKey((k) => k + 1)} />
        <FinaleSection
          onReplayCelebration={handleReplayCelebration}
          onReopenWelcome={handleReopenWelcome}
        />
      </main>
    </div>
  );
}

export default App;
