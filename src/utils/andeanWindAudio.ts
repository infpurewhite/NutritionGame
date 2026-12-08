// Andean Wind Synthesizer using pure Web Audio API
// Generates realistic alpine wind gusts, valley breezes, and dynamic altitudinal air pressure sounds.

import { retroAudio } from './retroAudio';

export type AltitudinalDirection = 'up' | 'down';

class AndeanWindAudioSynth {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private continuousSource: AudioBufferSourceNode | null = null;
  private continuousFilter: BiquadFilterNode | null = null;
  private continuousGain: GainNode | null = null;
  private isContinuousPlaying: boolean = false;
  private fadeTimeout: ReturnType<typeof setTimeout> | null = null;
  private lastScrollTime: number = 0;

  private getContext(): AudioContext | null {
    if (!retroAudio.isEnabled()) return null;
    if (typeof window === 'undefined') return null;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  /**
   * Generates a 3-second pink/brown-noise audio buffer with smooth looping.
   */
  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;

    const sampleRate = ctx.sampleRate;
    const bufferSize = sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const output = buffer.getChannelData(0);

    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise filter approximation (Paul Kellet's algorithm)
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    this.noiseBuffer = buffer;
    return buffer;
  }

  /**
   * Plays an immersive wind gust sound when transitioning between ecological floors.
   * - 'up': Ascending to higher altitude (e.g. Valles -> Altiplano, 3.800 msnm)
   *         Cold, howling, whistling high-frequency mountain gust with increasing resonance.
   * - 'down': Descending to lower altitude (e.g. Altiplano -> Amazonía, 140 msnm)
   *         Deep, warm, resonant downward rush of tropical thermal air.
   */
  public playWindGust(direction: AltitudinalDirection, targetAltitudeMeters: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const duration = 1.4; // seconds

      // 1. Noise Generator
      const noise = ctx.createBufferSource();
      noise.buffer = this.getNoiseBuffer(ctx);
      noise.loop = true;

      // 2. Main Wind Filter (Bandpass with resonance)
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';

      // 3. Overall Gain Envelope
      const gain = ctx.createGain();

      // Configure frequencies according to ascent or descent
      if (direction === 'up') {
        // Ascending to Puna / Altiplano: whistling gust rising
        const startFreq = 320;
        // The higher the target altitude, the higher and more piercing the wind whistle
        const endFreq = targetAltitudeMeters >= 3000 ? 1650 : 950;
        const peakGain = targetAltitudeMeters >= 3000 ? 0.28 : 0.22;

        filter.Q.setValueAtTime(2.2, now);
        filter.Q.exponentialRampToValueAtTime(4.5, now + duration * 0.7);

        filter.frequency.setValueAtTime(startFreq, now);
        filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration * 0.65);
        filter.frequency.exponentialRampToValueAtTime(endFreq * 0.8, now + duration);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + duration * 0.4);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        // High Altitude Whistling Flute / Cordillera Whistle overtone
        if (targetAltitudeMeters >= 2500) {
          const whistle = ctx.createOscillator();
          const whistleGain = ctx.createGain();

          whistle.type = 'sine';
          whistle.frequency.setValueAtTime(620, now);
          whistle.frequency.exponentialRampToValueAtTime(1150, now + duration * 0.6);
          whistle.frequency.exponentialRampToValueAtTime(840, now + duration);

          whistleGain.gain.setValueAtTime(0.0001, now);
          whistleGain.gain.exponentialRampToValueAtTime(0.035, now + duration * 0.45);
          whistleGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

          whistle.connect(whistleGain);
          whistleGain.connect(ctx.destination);

          whistle.start(now);
          whistle.stop(now + duration);
        }
      } else {
        // Descending to Valles / Tierras Bajas: deep thermal swoosh falling
        const startFreq = 1450;
        const endFreq = targetAltitudeMeters <= 500 ? 240 : 420;
        const peakGain = 0.24;

        filter.Q.setValueAtTime(3.8, now);
        filter.Q.exponentialRampToValueAtTime(1.8, now + duration * 0.8);

        filter.frequency.setValueAtTime(startFreq, now);
        filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration * 0.75);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + duration * 0.35);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      }

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start(now);
      noise.stop(now + duration + 0.05);
    } catch {
      // Safe fallback if AudioContext is restricted
    }
  }

  /**
   * Modulates dynamic continuous wind sound during manual scroll.
   * Frequency shifts with altitude (140m - 4.300m) and volume scales with scroll velocity.
   */
  public triggerScrollWind(
    currentAltitudeMeters: number,
    scrollSpeedPixels: number,
    direction: AltitudinalDirection
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    this.lastScrollTime = Date.now();

    try {
      const now = ctx.currentTime;

      // Initialize continuous node if not already running
      if (!this.isContinuousPlaying || !this.continuousGain || !this.continuousFilter) {
        const noise = ctx.createBufferSource();
        noise.buffer = this.getNoiseBuffer(ctx);
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = 2.4;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.001, now);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(now);

        this.continuousSource = noise;
        this.continuousFilter = filter;
        this.continuousGain = gain;
        this.isContinuousPlaying = true;
      }

      // Calculate altitude factor (0 at 140m -> 1 at 4300m)
      const altProgress = Math.max(0, Math.min(1, (currentAltitudeMeters - 140) / (4300 - 140)));
      // Base frequency: 280Hz in Amazonia up to 1350Hz in Altiplano
      let targetFreq = 280 + altProgress * 1070;
      if (direction === 'up') targetFreq *= 1.15;

      // Gain based on velocity (capped at 0.14 for gentle background immersion)
      const velocityFactor = Math.min(1, Math.abs(scrollSpeedPixels) / 40);
      const targetGain = 0.02 + velocityFactor * 0.12;

      this.continuousFilter.frequency.setTargetAtTime(targetFreq, now, 0.08);
      this.continuousGain.gain.setTargetAtTime(targetGain, now, 0.05);

      // Debounced fadeout when scrolling pauses
      if (this.fadeTimeout) clearTimeout(this.fadeTimeout);
      this.fadeTimeout = setTimeout(() => {
        this.stopScrollWind();
      }, 320);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Smoothly fades out continuous scroll wind.
   */
  public stopScrollWind() {
    if (!this.continuousGain || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      this.continuousGain.gain.setTargetAtTime(0.0001, now, 0.12);

      setTimeout(() => {
        if (Date.now() - this.lastScrollTime >= 300) {
          try {
            this.continuousSource?.stop();
            this.continuousSource?.disconnect();
          } catch {}
          this.continuousSource = null;
          this.continuousFilter = null;
          this.continuousGain = null;
          this.isContinuousPlaying = false;
        }
      }, 250);
    } catch {}
  }
}

export const andeanWindAudio = new AndeanWindAudioSynth();
