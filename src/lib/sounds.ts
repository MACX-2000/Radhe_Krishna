let ctx: AudioContext | null = null;
let tapAudio: HTMLAudioElement | null = null;
let tapVolume = 0.8;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

export function setTapVolume(v: number) {
  tapVolume = Math.max(0, Math.min(1, v));
  if (tapAudio) tapAudio.volume = tapVolume;
}

// Play the "Radhe" audio clip once per tap.
export function playBell() {
  if (typeof window === "undefined") return;
  try {
    if (!tapAudio) {
      tapAudio = new Audio("/radhe-tap.mp3");
      tapAudio.preload = "auto";
    }
    tapAudio.pause();
    tapAudio.currentTime = 0;
    tapAudio.volume = tapVolume;
    tapAudio.play().catch(() => {});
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
