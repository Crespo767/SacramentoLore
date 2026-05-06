import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { locations } from "@/data/locations";
import { factions } from "@/data/factions";
import { abilities } from "@/data/abilities";
import { equipment } from "@/data/equipment";
import { trails } from "@/data/redemptionTrails";
import { quickRules } from "@/data/rules";

export const Route = createFileRoute("/busca")({
  head: () => ({ meta: [{ title: "Busca — Sacramento RPG" }]}),
  component: Page,
});

type Result = { kind: string; name: string; desc: string; to: string };

function Page() {
  const [q, setQ] = useState("");

  const results = useMemo<Result[]>(() => {
    if (!q.trim()) return [];
    const s = q.toLowerCase();
    const all: Result[] = [
      ...locations.map(l => ({ kind: "Local", name: l.name, desc: l.summary, to: "/cidades" })),
      ...factions.map(f => ({ kind: "Facção", name: f.name, desc: f.summary, to: "/gangues" })),
      ...abilities.map(a => ({ kind: "Habilidade", name: a.name, desc: a.summary, to: "/habilidades" })),
      ...equipment.map(e => ({ kind: "Equipamento", name: e.name, desc: e.desc, to: "/equipamentos" })),
      ...trails.map(t => ({ kind: "Trilha", name: t.name, desc: t.premise, to: "/redencao" })),
      ...quickRules.map(r => ({ kind: "Regra", name: r.title, desc: r.text, to: "/regras" })),
    ];
    return all.filter(r => r.name.toLowerCase().includes(s) || r.desc.toLowerCase().includes(s)).slice(0, 50);
  }, [q]);

  return (
    <div>
      <PageHeader eyebrow="Procure" title="Busca Global" subtitle="Encontre cidades, gangues, regras, habilidades, equipamentos e trilhas." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 max-w-4xl">
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-accent size-4" />
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="O que procura?" className="w-full bg-input border border-border rounded pl-10 pr-3 py-3 text-base focus:outline-none focus:border-accent" />
        </div>
        <div className="space-y-2">
          {results.map((r, i) => (
            <Link key={i} to={r.to} className="block wood-card rounded p-4 hover:border-accent transition">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] uppercase tracking-wider bg-primary/30 text-accent px-2 py-0.5 rounded">{r.kind}</span>
                <h3 className="font-display text-accent uppercase text-sm">{r.name}</h3>
              </div>
              <p className="text-xs text-foreground/75">{r.desc}</p>
            </Link>
          ))}
          {q && results.length === 0 && <p className="text-muted-foreground italic">Nada encontrado nesse rastro.</p>}
        </div>
      </div>
    </div>
  );
}
