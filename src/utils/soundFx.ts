class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = "triangle",
    delay = 0,
    gainPeak = 0.14
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(620, 0.08, "sine", 0, 0.09);
  }

  playSnap() {
    this.playTone(480, 0.09, "triangle", 0, 0.11);
    this.playTone(720, 0.09, "sine", 0.04, 0.08);
  }

  playCorrect() {
    this.playTone(523.25, 0.14, "triangle", 0, 0.14);
    this.playTone(659.25, 0.16, "triangle", 0.09, 0.14);
    this.playTone(783.99, 0.24, "sine", 0.18, 0.15);
  }

  playWrong() {
    this.playTone(260, 0.16, "sawtooth", 0, 0.07);
    this.playTone(210, 0.22, "sawtooth", 0.11, 0.06);
  }

  playOpeningJingle() {
    // Warm Indonesian pelog-inspired welcoming pentatonic arpeggio
    const notes = [392.0, 440.0, 523.25, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.35, "triangle", idx * 0.11, 0.11);
    });
  }

  playUnlock() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, "triangle", idx * 0.08, 0.12);
    });
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const delays = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.55 : 0.22, "triangle", delays[idx], 0.14);
    });
  }
}

export const soundFx = new SoundEffectsEngine();
