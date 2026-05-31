import { useEffect, useState } from "react";

const QUOTES = [
  { hi: "राधे राधे बोलो, मन में प्रेम घोलो", en: "Chant Radhe Radhe, let love dissolve within" },
  { hi: "जय श्री राधे कृष्ण", en: "Glory to divine Radha and Krishna" },
  { hi: "वृन्दावन की धूल भी हमें प्यारी है", en: "Even the dust of Vrindavan is dear to us" },
  { hi: "नाम जप ही जीवन का सार है", en: "Chanting the holy name is the essence of life" },
  { hi: "राधे नाम सुख की खान है", en: "The name Radhe is a treasure of bliss" },
];

export function Quotes() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % QUOTES.length), 5000);
    return () => clearInterval(t);
  }, []);
  const q = QUOTES[i];
  return (
    <section className="py-20 px-4">
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative glass-card rounded-3xl p-10 md:p-14 shadow-divine">
          <div className="absolute -inset-2 rounded-3xl aura blur-2xl opacity-50 -z-10" />
          <div className="text-3xl mb-4">🪷</div>
          <p key={q.hi} className="font-display text-3xl md:text-4xl text-divine animate-fade-in">
            {q.hi}
          </p>
          <p key={q.en} className="text-muted-foreground mt-4 italic animate-fade-in">
            “{q.en}”
          </p>
          <div className="mt-6 flex justify-center gap-2">
            {QUOTES.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-[var(--saffron)]" : "w-1.5 bg-muted"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
