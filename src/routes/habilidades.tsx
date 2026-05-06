import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import { abilities } from "@/data/abilities";

export const Route = createFileRoute("/habilidades")({
  head: () => ({ meta: [
    { title: "Habilidades — Sacramento RPG" },
    { name: "description", content: "Habilidades de combate e profissão do Oeste Selvagem." },
  ]}),
  component: Page,
});

function Page() {
  const [tab, setTab] = useState<"combate" | "profissão">("combate");
  const list = abilities.filter(a => a.type === tab);

  return (
    <div>
      <PageHeader eyebrow="Talentos" title="Habilidades" subtitle="Do gatilho rápido ao charme certeiro." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <div className="flex gap-2 mb-6 border-b border-border">
          {(["combate", "profissão"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-3 font-display uppercase tracking-wider text-sm transition ${tab === t ? "text-accent border-b-2 border-accent" : "text-foreground/60 hover:text-accent"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map(a => (
            <article key={a.name} className="wood-card rounded p-5 hover:border-accent transition">
              <h3 className="font-display text-lg text-accent uppercase">{a.name}</h3>
              <p className="text-sm text-foreground/80 mt-2">{a.summary}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {a.tags.map(t => <span key={t} className="text-[10px] uppercase tracking-wider bg-coal/60 text-accent/80 px-2 py-0.5 rounded">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
