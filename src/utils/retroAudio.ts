// Retro 8-bit Synthesizer for Andean Explorer Game sound effects
// Built with pure Web Audio API (zero external dependencies, reliable and lightweight)

class RetroAudioSynth {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean = true;
  private hasUserInteracted: boolean = false;
  private gestureListenersAttached: boolean = false;

  constructor() {
    // Check localStorage preference safely
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('retro_sound_enabled');
        if (saved !== null) {
          this.soundEnabled = saved === 'true';
        }
        this.setupLifecycleListeners();
      }
    } catch {
      // Safe fallback if localStorage is unavailable
    }
  }

  /**
   * Sets up gesture activation and visibility lifecycle listeners to adhere to
   * browser autoplay policies and prevent battery/CPU drain on mobile backgrounds.
   */
  private setupLifecycleListeners() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (this.gestureListenersAttached) return;

    const onUserGesture = () => {
      this.hasUserInteracted = true;
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      // Detach once first user gesture is registered
      ['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
        window.removeEventListener(evt, onUserGesture);
      });
      this.gestureListenersAttached = false;
    };

    ['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, onUserGesture, { passive: true, capture: true });
    });
    this.gestureListenersAttached = true;

    // Visibility change listener: automatically suspend on backgrounding, resume on focus
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      try {
        if (document.hidden) {
          if (this.ctx.state === 'running') {
            this.ctx.suspend().catch(() => {});
          }
        } else {
          if (this.soundEnabled && this.hasUserInteracted && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
        }
      } catch {
        // Safe fallback for restricted environments
      }
    });
  }

  private getContext(): AudioContext | null {
    if (!this.soundEnabled) return null;
    if (typeof window === 'undefined') return null;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtx) return null;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }

      if (this.ctx.state === 'suspended' && this.hasUserInteracted) {
        this.ctx.resume().catch(() => {});
      }

      return this.ctx;
    } catch {
      // Return null on security restrictions or disabled flags
      return null;
    }
  }

  public isEnabled(): boolean {
    return this.soundEnabled;
  }

  public setEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('retro_sound_enabled', String(this.soundEnabled));
      }
    } catch {
      // ignore
    }
  }

  public toggleSound(): boolean {
    this.soundEnabled = !this.soundEnabled;
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('retro_sound_enabled', String(this.soundEnabled));
      }
    } catch {
      // ignore
    }

    if (this.soundEnabled) {
      this.playStepSound();
    }
    return this.soundEnabled;
  }

  /**
   * Helper to safely disconnect and garbage-collect transient audio nodes.
   */
  private scheduleDisposal(osc: OscillatorNode, gain: GainNode, stopTime: number) {
    osc.stop(stopTime);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Safe fallback
      }
    };
  }

  /**
   * Explorer step sound
   * Short percussive beep/chirp as avatar steps between areas
   */
  public playStepSound() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      const now = ctx.currentTime;

      // Frequency glide 330Hz -> 560Hz
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.08);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      this.scheduleDisposal(osc, gain, now + 0.085);
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Classic Stage Enter / Selection sound
   * 8-bit ascending chime
   */
  public playStageEnterSound() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [440, 554, 659, 880]; // A4, C#5, E5, A5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);

        const startTime = now + idx * 0.05;
        gain.gain.setValueAtTime(0.15, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.12);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        this.scheduleDisposal(osc, gain, startTime + 0.12);
      });
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Superfood Harvest / Coin Ping
   */
  public playCollectSound() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();

      osc1.type = 'square';
      osc1.frequency.setValueAtTime(987.77, now); // B5
      osc1.frequency.setValueAtTime(1318.51, now + 0.08); // E6

      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc1.connect(gain1);
      gain1.connect(ctx.destination);

      osc1.start(now);
      this.scheduleDisposal(osc1, gain1, now + 0.28);
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Victory Fanfare when Sector/Quiz is conquered
   */
  public playSuccessSound() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Classic victory cadence
      const notes = [
        { freq: 523.25, time: 0, dur: 0.1 }, // C5
        { freq: 659.25, time: 0.1, dur: 0.1 }, // E5
        { freq: 783.99, time: 0.2, dur: 0.1 }, // G5
        { freq: 1046.5, time: 0.3, dur: 0.25 }, // C6
      ];

      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(n.freq, now + n.time);

        const startTime = now + n.time;
        gain.gain.setValueAtTime(0.14, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + n.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        this.scheduleDisposal(osc, gain, startTime + n.dur);
      });
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Celebratory Fanfare Sting for Rewarded Doble Cosecha and Milestones
   */
  public playFanfare() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Majestic celebratory arpeggio: C5 -> E5 -> G5 -> C6 -> E6
      const notes = [
        { freq: 523.25, time: 0, dur: 0.12 }, // C5
        { freq: 659.25, time: 0.08, dur: 0.12 }, // E5
        { freq: 783.99, time: 0.16, dur: 0.14 }, // G5
        { freq: 1046.5, time: 0.24, dur: 0.18 }, // C6
        { freq: 1318.51, time: 0.34, dur: 0.35 }, // E6
      ];

      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.freq, now + n.time);

        const startTime = now + n.time;
        gain.gain.setValueAtTime(0.18, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + n.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        this.scheduleDisposal(osc, gain, startTime + n.dur);
      });
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Locked / Area Bump sound
   */
  public playLockedSound() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, now);
      osc.frequency.linearRampToValueAtTime(90, now + 0.12);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      this.scheduleDisposal(osc, gain, now + 0.12);
    } catch {
      // Safe no-op fallback
    }
  }

  /**
   * Error / Warning buzz sound (alias for playLockedSound)
   */
  public playErrorSound() {
    this.playLockedSound();
  }
}

export const retroAudio = new RetroAudioSynth();
