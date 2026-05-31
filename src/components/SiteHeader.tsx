import { Moon, Sun, Music, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader({
  dark, setDark, music, setMusic,
}: {
  dark: boolean; setDark: (v: boolean) => void;
  music: boolean; setMusic: (v: boolean) => void;
}) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/40 border-b border-[oklch(0.85_0.14_88_/_0.25)]">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2 font-display text-xl text-divine">
          <span className="text-2xl">🪷</span> Radhe Radhe
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#jap" className="hover:text-foreground transition-colors">Jap</a>
          <a href="#gallery" className="hover:text-foreground transition-colors">Darshan</a>
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={() => setMusic(!music)} aria-label="Toggle flute">
            {music ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}
