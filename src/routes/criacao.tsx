import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/criacao")({
  head: () => ({ meta: [
    { title: "Criação de Personagem — Sacramento RPG" },
    { name: "description", content: "Passos para criar seu pistoleiro, fora-da-lei ou viajante do Oeste Selvagem." },
  ]}),
  component: Page,
});

const steps = [
  { n: 1, t: "Definir Conceito", d: "Quem é seu personagem em uma frase. Pistoleiro arrependido? Médica do sertão? Filho de barão?" },
  { n: 2, t: "Anotar Condições", d: "Vida, Defesa, Iniciativa, Movimento, Ações de Combate e Dor." },
  { n: 3, t: "Distribuir Atributos", d: "Físico, Velocidade, Intelecto e Coragem." },
  { n: 4, t: "Distribuir Antecedentes", d: "Os 8 antecedentes que dizem de onde você veio." },
  { n: 5, t: "Escolher Habilidades", d: "Combate e profissão. Comece com poucas; cresça em jogo." },
  { n: 6, t: "Escolher Trilha de Redenção", d: "Fuga, Vingança, Dívida, Remorso, Ambição ou Recomeço." },
  { n: 7, t: "Recompensas, Montaria e Equipamentos", d: "Réis no bolso, cavalo no cabresto, ferro no coldre." },
];

const conditions = [
  { t: "Conceito", d: "A frase-resumo do seu personagem." },
  { t: "Condições", d: "Estados que afetam a ficha em jogo." },
  { t: "Dor", d: "O acúmulo de sofrimento físico e emocional." },
  { t: "Vida", d: "Quanto seu personagem aguenta antes de cair." },
  { t: "Defesa", d: "Quão difícil é te acertar." },
  { t: "Iniciativa", d: "Quem age primeiro na rodada." },
  { t: "Movimento", d: "Quantos passos você corre." },
  { t: "Ações de Combate", d: "Quantas coisas você faz na sua vez." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Personagem" title="Criação de Personagem" subtitle="Sete passos para colocar mais um nome na lápide ou na lenda." />
      <div className="px-4 sm:px-8 lg:px-12 py-8">
        <ol className="space-y-3 max-w-4xl mb-12">
          {steps.map(s => (
            <li key={s.n} className="wood-card rounded p-5 flex gap-4">
              <span className="font-western text-3xl text-accent shrink-0 w-12 text-center">{s.n}</span>
              <div>
                <h3 className="font-display text-lg text-accent uppercase">{s.t}</h3>
                <p className="text-foreground/80 text-sm mt-1">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="font-display text-2xl text-accent uppercase mb-4">Condições e Estatísticas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {conditions.map(c => (
            <div key={c.t} className="wood-card rounded p-4">
              <h4 className="font-display text-accent uppercase text-sm">{c.t}</h4>
              <p className="text-xs text-foreground/75 mt-1">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
