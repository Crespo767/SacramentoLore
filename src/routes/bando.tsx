import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/bando")({
  head: () => ({ meta: [
    { title: "Bando e Base — Sacramento RPG" },
    { name: "description", content: "O grupo, a base, aliados, notoriedade, eventos e descanso." },
  ]}),
  component: Page,
});

const cards = [
  { t: "Bando", d: "Família escolhida. Aliança forjada na pólvora. O grupo de personagens dos jogadores." },
  { t: "Base", d: "Lugar seguro entre aventuras. Pode ser uma fazenda, salão, vagão ou caverna." },
  { t: "Aliados", d: "PNJs que ajudam o bando — informantes, médicos, ferreiros, contatos políticos." },
  { t: "Notoriedade", d: "Sua fama no Oeste. Abre portas — e atrai problemas, recompensas e desafios." },
  { t: "Eventos", d: "Acontecem na base entre sessões: visitas, ataques, oportunidades, ofertas." },
  { t: "Descanso", d: "Recupera Vida, Dor e prepara o bando para a próxima desgraça." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="O Grupo" title="Bando e Base" subtitle="Sozinho ninguém sobrevive ao Oeste por muito tempo." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
        {cards.map(c => (
          <div key={c.t} className="wood-card rounded p-5">
            <h3 className="font-display text-lg text-accent uppercase mb-2">{c.t}</h3>
            <p className="text-foreground/80 text-sm">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
