import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/cartas-sina")({
  head: () => ({ meta: [
    { title: "Cartas de Sina — Sacramento RPG" },
    { name: "description", content: "Destino, oportunidade e drama — em cartas de baralho." },
  ]}),
  component: Page,
});

const cards = [
  { t: "Destino em Cartas", d: "Cartas de Sina representam destino e oportunidade dramática. O baralho conta a história junto com você." },
  { t: "Como Ganhar", d: "Por ações ousadas, avanço em uma trilha de redenção, ou em momentos importantes definidos pelo Juiz." },
  { t: "Como Usar", d: "Refazer testes, mudar o rumo de cenas ou interferir em combates e duelos." },
  { t: "O Juiz Também", d: "Quando jogadores usam suas cartas, o Juiz também pode receber. O destino corta dos dois lados." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Sorte e Destino" title="Cartas de Sina" subtitle="Quando o dado falha, ainda resta o baralho." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid sm:grid-cols-2 gap-5 max-w-5xl">
        {cards.map(c => (
          <div key={c.t} className="wood-card rounded p-6 relative overflow-hidden">
            <div className="absolute top-3 right-3 font-western text-5xl text-accent/10 select-none">♠</div>
            <h3 className="font-display text-lg text-accent uppercase mb-2">{c.t}</h3>
            <p className="text-foreground/85 text-sm">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
