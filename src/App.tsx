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
      {/* Persistent Enchanted Fairytale Garden Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#1a1316]">
        <img
          src="/images/garden-backdrop.jpg"
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center opacity-90"
        />
        {/* Warm sunlit honey-gold atmospheric haze */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_22%,rgba(255,214,158,0.16)_0%,rgba(54,35,34,0.22)_52%,rgba(20,14,16,0.62)_100%)]" />
        {/* Soft blush & lavender garden depth tint */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_82%,rgba(204,184,242,0.12)_0%,transparent_44%),radial-gradient(circle_at_85%_78%,rgba(255,185,168,0.12)_0%,transparent_44%)]" />
      </div>

      {/* Subtle warm painterly grain */}
      <div aria-hidden="true" className="grain-overlay fixed inset-0 z-0" />

      {/* GPU-smooth falling peach-rose petals, warm fireflies, floating hearts */}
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
