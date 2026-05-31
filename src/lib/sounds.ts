let ctx: AudioContext | null = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

export function playBell() {
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const freqs = [880, 1320, 1760];
  freqs.forEach((f, i) => {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    o.connect(g).connect(ac.destination);
    o.start(now);
    o.stop(now + 1.7);
  });
}

export function playCelebration() {
  const ac = getCtx();
  if (!ac) return;
  [0, 0.15, 0.3, 0.5].forEach((t) => setTimeout(() => playBell(), t * 1000));
}
