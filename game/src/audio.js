// The Last Light — sounds: tiny WebAudio chimes, synthesized, no audio files.
// Everything is generated at run time; the game ships no sound assets.

export function createSounds() {
  let ctx = null;

  function audio() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        return null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // A short sine blip at a frequency, fading out.
  function blip(freq, at, dur, gain) {
    const ac = audio();
    if (!ac) return;
    const osc = ac.createOscillator();
    const amp = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, ac.currentTime + at);
    amp.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
    osc.connect(amp);
    amp.connect(ac.destination);
    osc.start(ac.currentTime + at);
    osc.stop(ac.currentTime + at + dur + 0.05);
  }

  return {
    step() { blip(220, 0, 0.08, 0.05); },
    pickup() { blip(660, 0, 0.12, 0.12); blip(880, 0.09, 0.16, 0.12); },
    unlock() { blip(392, 0, 0.1, 0.12); blip(523, 0.1, 0.18, 0.12); },
    pour() { blip(180, 0, 0.25, 0.08); blip(140, 0.15, 0.3, 0.08); },
    spark() { blip(1200, 0, 0.06, 0.14); blip(1800, 0.05, 0.1, 0.1); },
    fanfare() {
      [523, 659, 784, 1047].forEach((freq, i) => blip(freq, i * 0.16, 0.5, 0.14));
    },
  };
}
