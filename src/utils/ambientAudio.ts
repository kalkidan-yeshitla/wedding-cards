import type { AmbientMood } from '../types/invitation';

// Soft, royalty-free chord progressions synthesized via Web Audio API
// Used as a graceful demo fallback when no external MP3 file is supplied.
const CHORD_PROGRESSIONS: Record<AmbientMood, number[][]> = {
  romantic: [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G
  ],
  botanical: [
    [293.66, 369.99, 440.0, 554.37], // Dmaj7
    [246.94, 293.66, 369.99, 440.0], // Bm7
    [196.0, 246.94, 293.66, 369.99], // Gmaj7
    [220.0, 277.18, 329.63, 440.0], // A
  ],
  regal: [
    [220.0, 261.63, 329.63, 440.0], // Am
    [174.61, 220.0, 261.63, 349.23], // F
    [196.0, 246.94, 293.66, 392.0], // G
    [164.81, 196.0, 246.94, 329.63], // Em
  ],
};

class AmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private isPlaying = false;

  start(mood: AmbientMood = 'romantic', volume = 0.25) {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = Math.min(Math.max(volume * 0.25, 0.03), 0.2);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    const chords = CHORD_PROGRESSIONS[mood] || CHORD_PROGRESSIONS.romantic;
    const playChord = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const chord = chords[this.step % chords.length];
      this.step += 1;

      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.28);

        noteGain.gain.setValueAtTime(0.0001, now + idx * 0.28);
        noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.24 : 0.14, now + idx * 0.28 + 0.35);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.28 + 3.6);

        osc.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start(now + idx * 0.28);
        osc.stop(now + idx * 0.28 + 3.8);
      });
    };

    playChord();
    this.timer = window.setInterval(playChord, 3800);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }
}

export const ambientPlayer = new AmbientPlayer();
