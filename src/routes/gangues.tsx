import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import { factions } from "@/data/factions";

export const Route = createFileRoute("/gangues")({
  head: () => ({ meta: [
    { title: "Gangues e Facções — Sacramento RPG" },
    { name: "description", content: "Bandoleiros, autoridades, religiosos e foras-da-lei do Oeste." },
  ]}),
  component: Page,
});

const types = ["todos", "gangue", "instituição", "ameaça", "autoridade", "religião", "criminosos"];

function Page() {
  const [t, setT] = useState("todos");
  const f = factions.filter(x => t === "todos" || x.type === t);

  return (
    <div>
      <PageHeader eyebrow="Forças do Oeste" title="Gangues e Facções" subtitle="Quem manda, quem reza e quem morre primeiro." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {types.map(x => (
            <button key={x} onClick={() => setT(x)}
              className={`px-3 py-2 text-xs font-display uppercase tracking-wider rounded border transition ${t === x ? "bg-primary/30 border-accent text-accent" : "border-border text-foreground/70 hover:border-accent"}`}>
              {x}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {f.map(x => (
            <article key={x.slug} className="wood-card rounded p-5 hover:border-accent transition">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-lg text-accent uppercase">{x.name}</h3>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-0.5 rounded shrink-0">{x.type}</span>
              </div>
              <p className="text-sm text-foreground/80">{x.summary}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {x.tags.map(tag => <span key={tag} className="text-[10px] uppercase tracking-wider bg-coal/60 text-accent/80 px-2 py-0.5 rounded">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
