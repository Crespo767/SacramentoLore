import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { galleryItems, galleryCategories } from "@/data/gallery";

export const Route = createFileRoute("/galeria")({
  head: () => ({ meta: [
    { title: "Galeria — Sacramento RPG" },
    { name: "description", content: "Galeria visual: capas, mapas e artes do universo Sacramento." },
  ]}),
  component: Page,
});

function Page() {
  const [cat, setCat] = useState("Todos");
  const [idx, setIdx] = useState(-1);
  const items = cat === "Todos" ? galleryItems : galleryItems.filter(i => i.category === cat);

  return (
    <div>
      <PageHeader eyebrow="Visual" title="Galeria" subtitle="Imagens do compêndio, mapas e trilhas." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {galleryCategories.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-3 py-2 text-xs font-display uppercase tracking-wider rounded border transition ${cat === c ? "bg-primary/30 border-accent text-accent" : "border-border text-foreground/70 hover:border-accent"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {items.map((it, i) => (
            <button key={i} onClick={() => setIdx(i)} className="bordered-frame rounded overflow-hidden group aspect-[4/3]">
              <img src={it.src} alt={it.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </button>
          ))}
        </div>
        <Lightbox open={idx >= 0} index={idx} close={() => setIdx(-1)} slides={items.map(i => ({ src: i.src, title: i.title }))} />
      </div>
    </div>
  );
}
