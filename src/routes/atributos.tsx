import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { attributes } from "@/data/attributes";
import { backgrounds } from "@/data/backgrounds";

export const Route = createFileRoute("/atributos")({
  head: () => ({ meta: [
    { title: "Atributos e Antecedentes — Sacramento RPG" },
    { name: "description", content: "Os 4 atributos e 8 antecedentes que definem seu personagem." },
  ]}),
  component: Page,
});

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Ficha" title="Atributos e Antecedentes" subtitle="O corpo, a mente e a história — tudo cabe em poucos números." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 max-w-7xl">
        <h2 className="font-display text-2xl text-accent uppercase mb-4">Os 4 Atributos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {attributes.map(a => (
            <div key={a.name} className="wood-card rounded p-5">
              <div className="text-3xl mb-2">{a.icon}</div>
              <h3 className="font-display text-lg text-accent uppercase">{a.name}</h3>
              <p className="text-sm text-foreground/80 mt-2">{a.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl text-accent uppercase mb-4">Os 8 Antecedentes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {backgrounds.map(b => (
            <div key={b.name} className="wood-card rounded p-5">
              <div className="text-3xl mb-2">{b.icon}</div>
              <h3 className="font-display text-lg text-accent uppercase">{b.name}</h3>
              <p className="text-sm text-foreground/80 mt-2">{b.desc}</p>
              <p className="text-xs text-muted-foreground italic mt-2">Ex: {b.examples}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
