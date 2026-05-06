import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { quickRules } from "@/data/rules";

export const Route = createFileRoute("/regras")({
  head: () => ({ meta: [
    { title: "Regras Rápidas — Sacramento RPG" },
    { name: "description", content: "Referência rápida: 1d6, testes, NA, bônus e penalidades." },
  ]}),
  component: Page,
});

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Mesa Rápida" title="Regras Rápidas" subtitle="O essencial para não travar a partida no meio do tiroteio." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
        {quickRules.map(r => (
          <div key={r.title} className="wood-card rounded p-5">
            <h3 className="font-display text-lg text-accent uppercase mb-2">{r.title}</h3>
            <p className="text-foreground/80 text-sm">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
