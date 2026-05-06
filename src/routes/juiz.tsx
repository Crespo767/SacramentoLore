import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/juiz")({
  head: () => ({ meta: [
    { title: "Guia do Juiz — Sacramento RPG" },
    { name: "description", content: "Conselhos para narrar Sacramento RPG: tom, segurança, antecipação." },
  ]}),
  component: Page,
});

const tips = [
  { t: "Diga Sim, Mas…", d: "Aceite ideias dos jogadores. Adicione consequências, não recuse a ação." },
  { t: "Antecipe Perigos", d: "Mostre a fumaça antes do incêndio. O jogador precisa sentir o perigo se aproximar." },
  { t: "Pistas Antes da Desgraça", d: "Ninguém gosta de morrer do nada. Plante avisos." },
  { t: "Tom de Faroeste Brasileiro", d: "Calor, poeira, café forte, lampião à noite, missa de domingo, violência cotidiana." },
  { t: "Use as Trilhas", d: "Trilhas de Redenção são o motor narrativo. Pressione-as constantemente." },
  { t: "Limites da Mesa", d: "Converse antes do jogo sobre temas difíceis. Respeite os limites combinados." },
  { t: "Acordos de Segurança", d: "Use ferramentas como X-Card, Linhas e Véus. São obrigatórias, não opcionais." },
  { t: "Personagens vs Mesa", d: "Personagens podem ser brutos e moralmente cinzentos — a mesa nunca deve propagar preconceito ou violência contra minorias." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Para Quem Conduz" title="Guia do Juiz" subtitle="A pessoa que segura as rédeas dessa diligência." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl">
        {tips.map(c => (
          <div key={c.t} className="wood-card rounded p-5">
            <h3 className="font-display text-base text-accent uppercase mb-2">{c.t}</h3>
            <p className="text-foreground/80 text-sm">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
