import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/sobre")({
  head: () => ({ meta: [
    { title: "O que é Sacramento RPG — Compêndio" },
    { name: "description", content: "Sacramento RPG é um RPG de velho oeste à brasileira, com dilemas morais, baralho e dado de seis." },
  ]}),
  component: Page,
});

const blocks = [
  { title: "Faroeste à Brasileira", text: "Sacramento RPG é um RPG de velho oeste à brasileira. O cenário mistura faroeste, uma Minas Gerais fictícia, violência humana, dilemas morais e a busca por redenção." },
  { title: "Não é Fantasia Medieval", text: "Aqui não há elfos, anões, dragões ou magia tradicional. O perigo central é a crueldade humana — ganância, guerra, injustiça e a luta crua pela sobrevivência." },
  { title: "Sistema de Dado e Baralho", text: "O sistema usa dados de seis lados (1d6) e baralho comum. Mecânica direta, narrativa pesada." },
  { title: "Anti-Heróis", text: "Os personagens costumam ser pistoleiros, foras-da-lei, caçadores, trabalhadores duros, vigaristas, sobreviventes e gente buscando uma segunda chance." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Compêndio" title="O que é Sacramento RPG" subtitle="Velho oeste, sertão mineiro, sangue e redenção." />
      <div className="px-4 sm:px-8 lg:px-12 py-10 grid md:grid-cols-2 gap-5 max-w-6xl">
        {blocks.map(b => (
          <div key={b.title} className="wood-card rounded p-6">
            <h3 className="font-display text-xl text-accent uppercase mb-3">{b.title}</h3>
            <p className="text-foreground/85">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
