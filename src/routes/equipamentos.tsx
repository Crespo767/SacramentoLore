import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import { equipment } from "@/data/equipment";

export const Route = createFileRoute("/equipamentos")({
  head: () => ({ meta: [
    { title: "Equipamentos — Sacramento RPG" },
    { name: "description", content: "Armas, proteções, itens, explosivos, montarias e serviços do Oeste." },
  ]}),
  component: Page,
});

const types = [
  { v: "todos", l: "Todos" },
  { v: "arma-fogo", l: "Armas de Fogo" },
  { v: "corpo-a-corpo", l: "Corpo a Corpo" },
  { v: "protecao", l: "Proteções" },
  { v: "item", l: "Itens" },
  { v: "explosivo", l: "Explosivos" },
  { v: "montaria", l: "Montarias" },
  { v: "servico", l: "Serviços" },
];

function Page() {
  const [t, setT] = useState("todos");
  const list = equipment.filter(e => t === "todos" || e.type === t);

  return (
    <div>
      <PageHeader eyebrow="Loja do Oeste" title="Equipamentos" subtitle="Compre certo. No sertão, ferramenta errada custa mais que dinheiro." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {types.map(x => (
            <button key={x.v} onClick={() => setT(x.v)}
              className={`px-3 py-2 text-xs font-display uppercase tracking-wider rounded border transition ${t === x.v ? "bg-primary/30 border-accent text-accent" : "border-border text-foreground/70 hover:border-accent"}`}>
              {x.l}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map(e => (
            <article key={e.name} className="wood-card rounded p-5 hover:border-accent transition">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-base text-accent uppercase">{e.name}</h3>
                <span className="text-xs text-gold font-display">{e.price}</span>
              </div>
              <p className="text-sm text-foreground/80">{e.desc}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {e.tags.map(tag => <span key={tag} className="text-[10px] uppercase tracking-wider bg-coal/60 text-accent/80 px-2 py-0.5 rounded">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
