let ctx: AudioContext | null = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

// Speak "Radhe" once using browser speech synthesis.
// Cancels any in-flight utterance so each tap = one fresh "Radhe".
export function playBell() {
  if (typeof window === "undefined") return;
  const synth = window.speechSynthesis;
  if (!synth) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance("Radhe");
    u.lang = "hi-IN";
    u.rate = 1;
    u.pitch = 1.15;
    u.volume = 1;
    const voices = synth.getVoices();
    const hindi = voices.find((v) => v.lang?.toLowerCase().startsWith("hi"));
    if (hindi) u.voice = hindi;
    synth.speak(u);
  } catch { /* noop */ }
}

export function playCelebration() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  [0, 0.2, 0.4].forEach((t) => {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = 880 + t * 400;
    g.gain.setValueAtTime(0.0001, now + t);
    g.gain.exponentialRampToValueAtTime(0.2, now + t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + 1.2);
    o.connect(g).connect(ac.destination);
    o.start(now + t);
    o.stop(now + t + 1.3);
  });
}
