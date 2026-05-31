import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Hero } from "@/components/Hero";
import { JapCounter } from "@/components/JapCounter";
import { Gallery } from "@/components/Gallery";
import { Quotes } from "@/components/Quotes";
import { FloatingPetals } from "@/components/FloatingPetals";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Radhe Radhe Mala Jap — 108 Naam Meditation" },
      { name: "description", content: "Chant Radhe Radhe with a virtual flower mala. Complete 108 naam jap in a peaceful Vrindavan-inspired meditation." },
      { property: "og:title", content: "Radhe Radhe Mala Jap" },
      { property: "og:description", content: "Chant with love and complete your 108 naam mala." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi:ital@0;1&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [dark, setDark] = useState(false);
  const [music, setMusic] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    if (music && !audioRef.current) {
      const a = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_1718e937a2.mp3?filename=indian-flute-meditation-101385.mp3");
      a.loop = true;
      a.volume = 0.25;
      audioRef.current = a;
    }
    const a = audioRef.current;
    if (!a) return;
    if (music) {
      a.muted = false;
      a.play().catch(() => {});
    } else {
      a.pause();
      a.muted = true;
      try { a.currentTime = 0; } catch {}
    }
  }, [music]);

  useEffect(() => () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
  }, []);

  return (
    <div className="min-h-screen relative">
      <FloatingPetals />
      <SiteHeader dark={dark} setDark={setDark} music={music} setMusic={setMusic} />
      <main>
        <Hero />
        <JapCounter soundOn={soundOn} setSoundOn={setSoundOn} />
        <Quotes />
        <Gallery />
      </main>
      <footer className="py-10 px-4 text-center text-sm text-muted-foreground">
        <p className="font-display text-lg text-divine">॥ राधे राधे ॥</p>
        <p className="mt-2">Made with devotion · Jai Shri Radhe Krishna</p>
      </footer>
    </div>
  );
}
