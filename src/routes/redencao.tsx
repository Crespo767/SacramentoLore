import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { trails } from "@/data/redemptionTrails";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export const Route = createFileRoute("/redencao")({
  head: () => ({ meta: [
    { title: "Trilhas de Redenção — Sacramento RPG" },
    { name: "description", content: "Os seis caminhos narrativos: Fuga, Vingança, Dívida, Remorso, Ambição e Recomeço." },
  ]}),
  component: Page,
});

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Caminhos da Alma" title="Trilhas de Redenção" subtitle="Seis estradas. Seis pesos. Seis formas de buscar paz — ou perdição." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid md:grid-cols-2 gap-6">
        {trails.map(t => <TrailCard key={t.slug} trail={t} />)}
      </div>
    </div>
  );
}

function TrailCard({ trail }: { trail: typeof trails[number] }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    const text = `${trail.name.toUpperCase()}\n${trail.premise}\n\n` + trail.steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
    navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <article className="wood-card rounded overflow-hidden flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <img src={trail.image} alt={trail.name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        <h3 className="absolute bottom-3 left-4 font-western text-4xl text-accent glow-text">{trail.name}</h3>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="italic text-foreground/85 text-sm mb-4">"{trail.premise}"</p>
        {open && (
          <ol className="space-y-2 mb-4">
            {trail.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="font-western text-accent shrink-0 w-6">{i + 1}.</span>
                <span className="text-foreground/85">{s}</span>
              </li>
            ))}
          </ol>
        )}
        <div className="mt-auto flex gap-2 pt-2">
          <button onClick={() => setOpen(!open)} className="btn-western flex-1 !py-2 !text-xs">{open ? "Recolher" : "Ver os 6 passos"}</button>
          <button onClick={copy} className="btn-ghost-western !py-2 !px-3" aria-label="Copiar">
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}
