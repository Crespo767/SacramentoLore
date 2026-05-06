import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";
import { locations } from "@/data/locations";

export const Route = createFileRoute("/cidades")({
  head: () => ({ meta: [
    { title: "Cidades e Regiões — Sacramento RPG" },
    { name: "description", content: "Cidades, povoados, regiões e perigos do Oeste Selvagem." },
  ]}),
  component: Page,
});

const types = ["todos", "cidade", "povoado", "regiao", "perigo", "lenda", "territorio"];

function Page() {
  const [type, setType] = useState("todos");
  const [q, setQ] = useState("");
  const filtered = locations.filter(l =>
    (type === "todos" || l.type === type) && l.name.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <PageHeader eyebrow="Geografia" title="Cidades e Regiões" subtitle="De Belo Horizonte ao Sertão de Fungos — cada lugar tem seu pó e sua lei." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-wrap gap-2 mb-4 items-center">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar local…" className="bg-input border border-border rounded px-3 py-2 text-sm flex-1 min-w-[200px] focus:outline-none focus:border-accent" />
          {types.map(t => (
            <button key={t} onClick={() => setType(t)}
              className={`px-3 py-2 text-xs font-display uppercase tracking-wider rounded border transition ${type === t ? "bg-primary/30 border-accent text-accent" : "border-border text-foreground/70 hover:border-accent"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(l => (
            <article key={l.slug} className="wood-card rounded p-5 hover:border-accent transition">
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-lg text-accent uppercase">{l.name}</h3>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-0.5 rounded shrink-0">{l.type}</span>
              </div>
              <p className="text-sm text-foreground/80">{l.summary}</p>
              <div className="flex flex-wrap gap-1 mt-3">
                {l.tags.map(t => <span key={t} className="text-[10px] uppercase tracking-wider bg-coal/60 text-accent/80 px-2 py-0.5 rounded">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
