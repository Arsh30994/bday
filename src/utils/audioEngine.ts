/**
 * Self-contained Web Audio API music box & delicate SFX engine.
 * Plays a gentle, original dreamy music-box waltz (non-copyrighted, zero external files)
 * and only initializes after an explicit user interaction.
 * Fails gracefully if audio is unsupported or blocked.
 */

type Listener = (state: { playing: boolean; muted: boolean; available: boolean }) => void;

// Gentle original lullaby motif in F major (frequencies in Hz)
// [melodyNote, durationBeats, bassNote?]
const LULLABY_SCORE: Array<[number | null, number, number?]> = [
  // Phrase 1
  [349.23, 1, 174.61], // F4 + F3
  [440.0, 1],           // A4
  [523.25, 1, 220.0],   // C5 + A3
  [659.25, 1.5, 261.63],// E5 + C4
  [587.33, 0.5],        // D5
  [523.25, 1, 196.0],   // C5 + G3
  [440.0, 2, 174.61],   // A4 + F3

  // Phrase 2
  [392.0, 1, 196.0],    // G4 + G3
  [466.16, 1],          // Bb4
  [587.33, 1, 233.08],  // D5 + Bb3
  [523.25, 1.5, 261.63],// C5 + C4
  [440.0, 0.5],         // A4
  [392.0, 1, 196.0],    // G4 + G3
  [349.23, 2, 174.61],  // F4 + F3

  // Phrase 3 (lifted)
  [523.25, 1, 220.0],   // C5 + A3
  [587.33, 1],          // D5
  [659.25, 1, 261.63],  // E5 + C4
  [698.46, 1.5, 293.66],// F5 + D4
  [659.25, 0.5],        // E5
  [587.33, 1, 233.08],  // D5 + Bb3
  [523.25, 2, 174.61],  // C5 + F3

  // Phrase 4 (resolve)
  [440.0, 1, 220.0],    // A4 + A3
  [523.25, 1],          // C5
  [466.16, 1, 233.08],  // Bb4 + Bb3
  [440.0, 1, 261.63],   // A4 + C4
  [392.0, 1, 196.0],    // G4 + G3
  [349.23, 2.5, 174.61],// F4 + F3
  [null, 0.5],
];

class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private available = typeof window !== 'undefined' && Boolean(window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
  private schedulerTimer: number | null = null;
  private noteIndex = 0;
  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState() {
    return {
      playing: this.isPlaying,
      muted: this.isMuted,
      available: this.available,
    };
  }

  private emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  private ensureContext(): AudioContext | null {
    if (!this.available) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : 0.72;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.24;
        this.musicGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = 0.34;
        this.sfxGain.connect(this.masterGain);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      this.available = false;
      this.emit();
      return null;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    destination: GainNode | null,
    options: { type?: OscillatorType; volume?: number; startOffset?: number; attack?: number; shimmer?: boolean } = {},
  ) {
    const ctx = this.ctx;
    if (!ctx || !destination) return;
    const now = ctx.currentTime + (options.startOffset ?? 0);
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = options.type ?? 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const vol = options.volume ?? 0.2;
    const attack = options.attack ?? 0.02;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(vol, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);

    if (options.shimmer) {
      const harmonic = ctx.createOscillator();
      const hEnv = ctx.createGain();
      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);
      hEnv.gain.setValueAtTime(0.0001, now);
      hEnv.gain.exponentialRampToValueAtTime(vol * 0.22, now + attack);
      hEnv.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.72);
      harmonic.connect(hEnv);
      hEnv.connect(destination);
      harmonic.start(now);
      harmonic.stop(now + duration + 0.04);
    }
  }

  private scheduleNextNote() {
    if (!this.isPlaying || !this.ctx || !this.musicGain) return;
    const [melody, beats, bass] = LULLABY_SCORE[this.noteIndex % LULLABY_SCORE.length];
    const beatMs = 680; // dreamy ~88 bpm music box
    const durationSec = (beats * beatMs) / 1000;

    if (melody) {
      this.playTone(melody, Math.max(durationSec * 1.45, 1.4), this.musicGain, {
        type: 'sine',
        volume: 0.22,
        attack: 0.025,
        shimmer: true,
      });
    }
    if (bass) {
      this.playTone(bass, Math.max(durationSec * 2.1, 2.2), this.musicGain, {
        type: 'sine',
        volume: 0.14,
        attack: 0.09,
      });
    }

    this.noteIndex = (this.noteIndex + 1) % LULLABY_SCORE.length;
    this.schedulerTimer = window.setTimeout(() => this.scheduleNextNote(), beats * beatMs);
  }

  public startMusic() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNextNote();
    this.emit();
  }

  public pauseMusic() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.emit();
  }

  public toggleMusic() {
    if (this.isPlaying) {
      this.pauseMusic();
    } else {
      this.startMusic();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.72, this.ctx.currentTime, 0.06);
    }
    this.emit();
  }

  // ---- Delicate UI & Celebration Sound Effects ----

  public playEnterChime() {
    if (!this.ensureContext() || this.isMuted) return;
    const notes = [349.23, 440.0, 523.25, 659.25, 880.0];
    notes.forEach((n, i) => {
      this.playTone(n, 1.5, this.sfxGain, {
        type: 'sine',
        volume: 0.14,
        startOffset: i * 0.09,
        attack: 0.02,
        shimmer: true,
      });
    });
  }

  public playSealBreak() {
    if (!this.ensureContext() || this.isMuted) return;
    this.playTone(587.33, 0.5, this.sfxGain, { type: 'triangle', volume: 0.12, shimmer: true });
    this.playTone(783.99, 0.85, this.sfxGain, { type: 'sine', volume: 0.15, startOffset: 0.1, shimmer: true });
  }

  public playGiftOpen() {
    if (!this.ensureContext() || this.isMuted) return;
    const sparkle = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    sparkle.forEach((n, i) => {
      this.playTone(n, 1.15, this.sfxGain, {
        type: 'sine',
        volume: 0.14,
        startOffset: i * 0.065,
        attack: 0.015,
        shimmer: true,
      });
    });
  }

  public playStarReveal() {
    if (!this.ensureContext() || this.isMuted) return;
    this.playTone(698.46, 0.9, this.sfxGain, { type: 'sine', volume: 0.13, shimmer: true });
    this.playTone(1046.5, 1.1, this.sfxGain, { type: 'sine', volume: 0.1, startOffset: 0.08, shimmer: true });
  }

  public playCandleBlow() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted || !this.sfxGain) return;
    try {
      const length = Math.floor(ctx.sampleRate * 0.22);
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 950;
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      noise.start();
    } catch {
      // Ignore audio errors cleanly
    }
    this.playTone(587.33, 0.45, this.sfxGain, { type: 'sine', volume: 0.08, startOffset: 0.05 });
  }

  public playCelebrationFanfare() {
    if (!this.ensureContext() || this.isMuted) return;
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
    chord.forEach((n, i) => {
      this.playTone(n, 1.8, this.sfxGain, {
        type: 'sine',
        volume: 0.12,
        startOffset: i * 0.075,
        attack: 0.02,
        shimmer: true,
      });
    });
  }

  public dispose() {
    this.pauseMusic();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const audioEngine = new AudioEngine();
