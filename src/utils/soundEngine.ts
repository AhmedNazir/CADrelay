/**
 * Web Audio API sound synthesizer for CADrelay simulation feedback:
 * - Continuous modulated buzzer/siren when BUZZER components are energized
 * - Mechanical relay/contactor clack when coils energize/de-energize
 * - Short-circuit trip & overload warning tones
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private buzzerNodes: {
    osc: OscillatorNode;
    lfo: OscillatorNode;
    lfoGain: GainNode;
    gain: GainNode;
  } | null = null;

  private getContext(): AudioContext | null {
    try {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtor();
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => undefined);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  /** Starts or stops the continuous industrial buzzer/siren sound. */
  setBuzzerActive(active: boolean, enabled: boolean): void {
    const shouldPlay = active && enabled;
    if (shouldPlay) {
      if (this.buzzerNodes) return;
      const ctx = this.getContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        // Industrial panel buzzer: 760 Hz sawtooth with 5 Hz warble, low-passed for warmth
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(760, now);

        lfo.type = "sine";
        lfo.frequency.setValueAtTime(5, now);
        lfoGain.gain.setValueAtTime(65, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2100, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        lfo.start(now);

        this.buzzerNodes = { osc, lfo, lfoGain, gain };
      } catch {
        // Ignore audio errors before user gesture
      }
    } else if (this.buzzerNodes) {
      const nodes = this.buzzerNodes;
      this.buzzerNodes = null;
      try {
        const ctx = this.ctx;
        if (ctx) {
          const now = ctx.currentTime;
          nodes.gain.gain.cancelScheduledValues(now);
          nodes.gain.gain.setValueAtTime(
            Math.max(0.0001, nodes.gain.gain.value),
            now,
          );
          nodes.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
          nodes.osc.stop(now + 0.05);
          nodes.lfo.stop(now + 0.05);
        } else {
          nodes.osc.stop();
          nodes.lfo.stop();
        }
      } catch {
        // Ignore already-stopped oscillator errors
      }
    }
  }

  /** Short mechanical click when a relay/contactor coil changes state. */
  playRelayClick(energized: boolean, enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(energized ? 320 : 210, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.025);

      gain.gain.setValueAtTime(energized ? 0.06 : 0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
    } catch {
      // Ignore audio errors before user gesture
    }
  }

  /** Low-frequency thump for short-circuit / breaker trip. */
  playTripSound(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.45);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    } catch {
      // Ignore audio errors before user gesture
    }
  }

  /** Warning double-beep when an overload condition is detected. */
  playOverloadSound(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      for (let i = 0; i < 2; i += 1) {
        const start = now + i * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i === 0 ? 520 : 420, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.11);
      }
    } catch {
      // Ignore audio errors before user gesture
    }
  }
}

export const soundEngine = new SoundEngine();
