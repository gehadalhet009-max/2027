/**
 * ALYA — A TIMELESS CONNECTION
 * Ambient Web Audio Synthesizer & Delicate Chimes
 * Zero external audio files required. Never autoplays.
 */

class AlyaAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.padGain = null;
    this.enabled = false;
    this.initialized = false;
    this.chordTimer = null;
    this.chordIndex = 0;

    // Warm, ethereal major-9th / suspended harmonic palette (in Hz)
    this.chords = [
      [146.83, 220.0, 277.18, 329.63, 440.0], // Dmaj9-like airy voicing
      [123.47, 185.0, 246.94, 293.66, 369.99], // Bm7 / 9
      [196.0, 246.94, 293.66, 369.99, 440.0], // Gmaj9
      [164.81, 220.0, 293.66, 329.63, 493.88], // A11 / Em feel
    ];
  }

  init() {
    if (this.initialized) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.padGain = this.ctx.createGain();
      this.padGain.gain.value = 0.14;

      // Soft low-pass filter for velvety cosmic warmth
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 820;
      this.filter.Q.value = 0.8;

      this.padGain.connect(this.filter);
      this.filter.connect(this.masterGain);

      this.initialized = true;
      return true;
    } catch (err) {
      return false;
    }
  }

  async toggle() {
    if (!this.initialized && !this.init()) return false;

    if (this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (err) {
        // Ignore resume rejection if blocked
      }
    }

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;

    if (this.enabled) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.65, now + 1.8);
      this.startPadLoop();
      this.playChime(587.33, 0.12, 2.2); // gentle D5 welcome note
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      this.stopPadLoop();
    }

    return this.enabled;
  }

  startPadLoop() {
    this.stopPadLoop();
    this.playChord(this.chords[this.chordIndex]);
    this.chordIndex = (this.chordIndex + 1) % this.chords.length;

    this.chordTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      this.playChord(this.chords[this.chordIndex]);
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }, 6800);
  }

  stopPadLoop() {
    if (this.chordTimer) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
  }

  playChord(freqs) {
    if (!this.ctx || !this.padGain) return;
    const now = this.ctx.currentTime;
    const duration = 7.4;

    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      // Tiny detune for warm shimmer
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((i - 2) * 3.5, now);

      const peak = i === 0 ? 0.22 : 0.1 / Math.sqrt(i + 1);
      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.exponentialRampToValueAtTime(peak, now + 2.4);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(oscGain);
      oscGain.connect(this.padGain);

      osc.start(now);
      osc.stop(now + duration + 0.15);
    });
  }

  playChime(freq = 659.25, volume = 0.08, duration = 2.0) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.0, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(volume * 0.22, now);
    overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.45);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  playTransition() {
    if (!this.enabled) return;
    const notes = [440, 587.33, 659.25, 880];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playChime(n, 0.055, 2.4), idx * 95);
    });
  }

  playEnvelopeOpen() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playChime(n, 0.06, 2.6), idx * 120);
    });
  }

  playStarTap() {
    if (!this.enabled) return;
    const scale = [587.33, 659.25, 739.99, 880, 987.77, 1174.66];
    const pick = scale[Math.floor(Math.random() * scale.length)];
    this.playChime(pick, 0.05, 1.8);
  }

  playFinale() {
    if (!this.enabled) return;
    const arpeggio = [293.66, 440, 554.37, 659.25, 880, 1174.66];
    arpeggio.forEach((n, idx) => {
      setTimeout(() => this.playChime(n, 0.075, 3.6), idx * 140);
    });
  }

  playCelebrationBurst() {
    if (!this.enabled) return;
    const pool = [739.99, 880, 987.77, 1174.66, 1318.51];
    for (let i = 0; i < 3; i++) {
      const f = pool[Math.floor(Math.random() * pool.length)];
      setTimeout(() => this.playChime(f, 0.04, 1.6), i * 75);
    }
  }
}

window.AlyaAudio = new AlyaAudio();
