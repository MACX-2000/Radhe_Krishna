import radhaKrishna from "@/assets/radha-krishna.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-12 px-4">
      <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-2 items-center">
        <div className="text-center md:text-left">
          <p className="font-display text-lg text-divine mb-3 animate-fade-in">॥ राधे राधे ॥</p>
          <h1 className="font-display text-5xl md:text-7xl leading-tight text-divine animate-rise">
            Radhe Radhe<br />Mala Jap
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-md mx-auto md:mx-0 animate-rise" style={{ animationDelay: "0.1s" }}>
            Chant with love and complete your sacred 108 naam mala — a peaceful Vrindavan meditation in your hands.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start animate-rise" style={{ animationDelay: "0.2s" }}>
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-[var(--saffron)] via-[var(--gold)] to-[var(--rose)] text-primary-foreground border-0 shadow-divine hover:opacity-95">
              <a href="#jap">Begin Jap 🌸</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href="#gallery">Divine Darshan</a>
            </Button>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-6 aura blur-3xl opacity-80 -z-10" />
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-divine border border-[oklch(0.85_0.14_88_/_0.4)]">
            <img
              src={radhaKrishna}
              alt="Radha Krishna in Vrindavan"
              width={1024}
              height={1024}
              className="w-full h-auto"
            />
          </div>
          <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-4 py-3 text-sm shadow-glow animate-rise" style={{ animationDelay: "0.3s" }}>
            <span className="font-display text-divine">108</span> sacred beads
          </div>
        </div>
      </div>
    </section>
  );
}
