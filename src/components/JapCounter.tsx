import { useCallback, useEffect, useRef, useState } from "react";
import { Mala } from "./Mala";
import { playBell, playCelebration, setTapVolume } from "@/lib/sounds";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { RotateCcw, Bell, BellOff, Volume2 } from "lucide-react";


const TOTAL = 108;
const STORAGE_KEY = "radhe-mala-progress-v1";
const TODAY_KEY = "radhe-mala-today-v1";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function JapCounter({ soundOn, setSoundOn }: { soundOn: boolean; setSoundOn: (v: boolean) => void }) {
  const [count, setCount] = useState(0);
  const [today, setToday] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const tickRef = useRef<number | undefined>(undefined);

  useEffect(() => { setTapVolume(volume); }, [volume]);


  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCount(Math.min(TOTAL, parseInt(raw) || 0));
      const t = JSON.parse(localStorage.getItem(TODAY_KEY) || "{}");
      if (t.date === todayStr()) setToday(t.count || 0);
    } catch { /* noop */ }
  }, []);

  // persist
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, String(count)); } catch { /* noop */ }
  }, [count]);
  useEffect(() => {
    try { localStorage.setItem(TODAY_KEY, JSON.stringify({ date: todayStr(), count: today })); } catch { /* noop */ }
  }, [today]);

  const handleJap = useCallback(() => {
    if (count >= TOTAL) return;
    const next = count + 1;
    setCount(next);
    setToday((t) => t + 1);
    setJustAdded(true);
    if (tickRef.current) window.clearTimeout(tickRef.current);
    tickRef.current = window.setTimeout(() => setJustAdded(false), 700);
    if (soundOn) playBell();
    if (navigator.vibrate) navigator.vibrate(20);
    if (next === TOTAL) {
      setCelebrating(true);
      if (soundOn) playCelebration();
      if (navigator.vibrate) navigator.vibrate([60, 40, 60, 40, 120]);
    }
  }, [count, soundOn]);

  const reset = () => {
    setCount(0);
    setCelebrating(false);
  };

  const progress = (count / TOTAL) * 100;

  return (
    <section id="jap" className="relative py-20 px-4">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-display text-4xl md:text-6xl text-divine mb-3 animate-rise">
          जप माला
        </h2>
        <p className="text-muted-foreground mb-12 animate-rise" style={{ animationDelay: "0.1s" }}>
          Tap the lotus to chant <span className="text-foreground font-medium">Radhe Radhe</span>
        </p>

        <div className="relative">
          <Mala count={count} justAdded={justAdded} />

          {/* center button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={handleJap}
              disabled={count >= TOTAL}
              className="group relative h-40 w-40 md:h-48 md:w-48 rounded-full bg-gradient-to-br from-[oklch(0.92_0.14_75)] via-[oklch(0.82_0.16_55)] to-[oklch(0.72_0.18_30)] text-primary-foreground shadow-divine animate-glow-pulse transition-transform active:scale-95 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
              aria-label="Chant Radhe Radhe"
            >
              <span className="absolute inset-2 rounded-full border border-white/40" />
              <div className="relative flex flex-col items-center justify-center gap-1">
                <span className="font-display text-2xl md:text-3xl leading-none">राधे</span>
                <span className="font-display text-2xl md:text-3xl leading-none">राधे</span>
                <span className="mt-2 text-[10px] tracking-[0.3em] uppercase opacity-90">Tap to Jap</span>
              </div>
            </button>
          </div>
        </div>

        {/* counter readout */}
        <div className="mt-10 flex flex-col items-center gap-4 animate-fade-in">
          <div className="font-display text-5xl md:text-6xl text-divine tabular-nums">
            {count} <span className="text-foreground/40 text-3xl">/ 108</span>
          </div>
          <div className="h-2 w-full max-w-md rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--rose)] via-[var(--saffron)] to-[var(--gold)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-sm">
            <div className="glass-card rounded-full px-4 py-2">
              Today's Jap: <span className="font-medium text-foreground">{today}</span>
            </div>
            <Button variant="outline" size="sm" onClick={reset} className="rounded-full">
              <RotateCcw className="w-4 h-4" /> Reset Mala
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSoundOn(!soundOn)} className="rounded-full">
              {soundOn ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
              {soundOn ? "Voice On" : "Voice Off"}
            </Button>
            <div className="glass-card rounded-full px-4 py-2 flex items-center gap-3 min-w-[180px]">
              <Volume2 className="w-4 h-4 text-muted-foreground" />
              <Slider
                value={[volume * 100]}
                max={100}
                step={1}
                onValueChange={(v) => setVolume((v[0] ?? 0) / 100)}
                aria-label="Radhe voice volume"
              />
            </div>

          </div>
        </div>
      </div>

      {celebrating && <CelebrationOverlay onClose={() => setCelebrating(false)} />}
    </section>
  );
}

function CelebrationOverlay({ onClose }: { onClose: () => void }) {
  const petals = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 4 + Math.random() * 4,
    size: 14 + Math.random() * 20,
    hue: 20 + Math.random() * 60,
  }));
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-md animate-fade-in">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: "-5vh",
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, oklch(0.85 0.18 ${p.hue}), oklch(0.7 0.2 ${p.hue}))`,
            animation: `petal-shower ${p.duration}s linear ${p.delay}s forwards`,
            filter: "drop-shadow(0 2px 8px rgba(255,180,80,0.5))",
          }}
        />
      ))}
      <div className="relative glass-card rounded-3xl p-10 md:p-14 text-center max-w-md mx-4 shadow-glow animate-rise">
        <div className="absolute -inset-4 rounded-3xl aura blur-2xl -z-10" />
        <div className="text-6xl mb-4">🌸</div>
        <h3 className="font-display text-3xl md:text-4xl text-divine mb-2">राधे राधे</h3>
        <p className="font-display text-xl text-foreground">108 Radhe Radhe Jap Completed</p>
        <p className="text-muted-foreground mt-2 text-sm">May love and peace fill your heart</p>
        <Button onClick={onClose} className="mt-6 rounded-full bg-gradient-to-r from-[var(--saffron)] to-[var(--rose)] text-primary-foreground border-0">
          Begin New Mala
        </Button>
      </div>
    </div>
  );
}
