window.RapatRahasia = window.RapatRahasia || {};

// Efek suara Web Audio API sintetis tanpa ketergantungan file audio eksternal
window.RapatRahasia.sfx = new (class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  beep(freq = 520, duration = 0.09, type = "sine", vol = 0.12) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  flip() {
    this.beep(420, 0.07, "triangle", 0.12);
    setTimeout(() => this.beep(660, 0.11, "triangle", 0.12), 60);
  }

  eject() {
    this.beep(300, 0.14, "sawtooth", 0.12);
    setTimeout(() => this.beep(190, 0.24, "sawtooth", 0.12), 110);
  }

  win() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.beep(f, 0.18, "triangle", 0.14), i * 110);
    });
  }
})();
