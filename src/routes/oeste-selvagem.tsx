import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/oeste-selvagem")({
  head: () => ({ meta: [
    { title: "O Oeste Selvagem — Sacramento RPG" },
    { name: "description", content: "Cenário, ano de 1880, guerras do carvão e do ferro, e a redenção como motor narrativo." },
  ]}),
  component: Page,
});

const cards = [
  { t: "Ano de 1880", d: "O Oeste Selvagem está em plena efervescência. Trens cortam o sertão, fortunas se erguem e tombam." },
  { t: "Abertura do Oeste", d: "Novas terras se abrem ao colonizador. Com elas, novos conflitos, povos deslocados e ambições sem freio." },
  { t: "Guerra do Carvão", d: "Disputa sangrenta pelo controle das minas. Famílias inteiras desapareceram nas trincheiras de carvão." },
  { t: "Guerra de Ferro", d: "A expansão ferroviária trouxe progresso — e massacres. O ferro abriu caminho com sangue." },
  { t: "Sem Lei", d: "Fora dos centros urbanos, manda quem tem mais bala e mais coragem. Xerifes são raros, justiça mais ainda." },
  { t: "Belo Horizonte", d: "A fronteira entre civilização e caos. Cidade-trem, cidade-porto, cidade-pólvora." },
  { t: "Gangues e Barões", d: "Bandoleiros, políticos, foras-da-lei e caçadores de recompensa disputam o tabuleiro." },
  { t: "Redenção", d: "O grande motor narrativo. Toda alma do Oeste carrega um peso — e busca, à sua maneira, alguma forma de paz." },
];

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Cenário" title="O Oeste Selvagem" subtitle="O continente onde a poeira nunca assenta." />
      <div className="px-4 sm:px-8 lg:px-12 py-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl">
        {cards.map(c => (
          <div key={c.t} className="wood-card rounded p-6 hover:border-accent transition">
            <h3 className="font-display text-lg text-accent uppercase mb-2">{c.t}</h3>
            <p className="text-foreground/80 text-sm">{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
