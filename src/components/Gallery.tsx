import radhaKrishna from "@/assets/radha-krishna.jpg";
import vrindavan from "@/assets/vrindavan.jpg";
import godsPlan from "@/assets/darshan-gods-plan.jpg";
import collage from "@/assets/darshan-collage.jpg";
import godsPlanWide from "@/assets/darshan-gods-plan-wide.png";
import maharajBest from "@/assets/darshan-maharaj-best.png";

const items = [
  { src: radhaKrishna, title: "Radha Krishna", sub: "Eternal divine love", quote: "जय श्री राधे कृष्ण" },
  { src: vrindavan, title: "Vrindavan", sub: "The sacred land of leela", quote: "वृन्दावन धाम की जय" },
  { src: godsPlan, title: "God's Plan", sub: "Surrender to His will", quote: "॥ कृष्णं वन्दे जगद्गुरुम् ॥" },
  { src: collage, title: "Bhakti Darshan", sub: "Hare Krishna Mahamantra", quote: "हरे कृष्ण हरे कृष्ण" },
  { src: godsPlanWide, title: "Divine Sky", sub: "He holds every plan", quote: "सर्वं कृष्णमयं जगत्" },
  { src: maharajBest, title: "Shri Maharaj Ji", sub: "Blessings of the Guru", quote: "गुरु कृपा केवलम्" },
];

function handleDownload(src: string, title: string) {
  const link = document.createElement("a");
  link.href = src;
  link.download = `${title}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function Gallery() {
  return (
    <section id="gallery" className="py-20 px-4">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl text-divine mb-3">Divine Darshan</h2>
          <p className="text-muted-foreground">A glimpse of Vrindavan, Radha Krishna, and devotion</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {items.map((it, i) => (
            <article
              key={it.title}
              className="group relative rounded-3xl overflow-hidden glass-card transition-all duration-500 hover:-translate-y-2 hover:shadow-glow animate-rise"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="absolute -inset-1 rounded-3xl aura opacity-0 group-hover:opacity-60 blur-xl transition-opacity duration-500 -z-10" />
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={it.src}
                  alt={it.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                  onClick={() => handleDownload(it.src, it.title)}
                  className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-full text-sm font-medium shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
                  aria-label={`Download ${it.title}`}
                >
                  Download
                </button>
              </div>
              <div className="p-6 text-center">
                <h3 className="font-display text-2xl text-foreground">{it.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{it.sub}</p>
                <p className="font-display text-lg text-divine mt-3">{it.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
