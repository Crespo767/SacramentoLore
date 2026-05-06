import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

export const Route = createFileRoute("/combate")({
  head: () => ({ meta: [
    { title: "Combate e Duelos — Sacramento RPG" },
    { name: "description", content: "Rodadas, iniciativa por cartas, ações, dano, perigos e duelos." },
  ]}),
  component: Page,
});

const blocks = [
  { t: "Rodadas e Turnos", d: "O combate flui em rodadas. Cada um tem seu turno para agir." },
  { t: "Iniciativa por Cartas", d: "Compre uma carta. Naipes e valores definem a ordem de ação." },
  { t: "Ações de Combate", d: "Mover, atacar, recarregar, esquivar, gritar — gaste suas Ações com sabedoria." },
  { t: "Movimento", d: "Seu Movimento determina quanto avança em um turno." },
  { t: "Cobertura", d: "Atrás de barril, parede ou cavalo morto — toda cobertura conta." },
  { t: "Ataques", d: "1d6 + Antecedente vs Defesa do alvo. Simples e brutal." },
  { t: "Dano", d: "Reduz Vida. Excedeu? Bem-vindo ao tumulário." },
  { t: "Perigos", d: "Veneno, queda, fogo, sede. O Oeste mata de mil formas." },
];

function Page() {
  const [drawn, setDrawn] = useState<string | null>(null);
  const naipes = ["♠", "♥", "♦", "♣"];
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const draw = () => {
    const n = naipes[Math.floor(Math.random() * 4)];
    const v = valores[Math.floor(Math.random() * 13)];
    setDrawn(`${v}${n}`);
  };

  return (
    <div>
      <PageHeader eyebrow="Pólvora & Aço" title="Combate e Duelos" subtitle="O som do gatilho. O brilho do aço. O silêncio depois." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 max-w-7xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {blocks.map(b => (
            <div key={b.t} className="wood-card rounded p-5">
              <h3 className="font-display text-base text-accent uppercase mb-2">{b.t}</h3>
              <p className="text-foreground/80 text-sm">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="paper-card rounded p-8 max-w-3xl mx-auto text-center">
          <h2 className="font-western text-4xl mb-3">O Duelo</h2>
          <p className="italic mb-6">Dois pistoleiros. Um pôr do sol. Uma carta para decidir tudo.</p>
          <button onClick={draw} className="btn-western mx-auto">Puxar Carta</button>
          {drawn && (
            <div className="mt-6 inline-block text-6xl font-western bg-coal text-accent px-8 py-4 rounded border border-accent/40">
              {drawn}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
