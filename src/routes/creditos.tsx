import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/creditos")({
  head: () => ({ meta: [
    { title: "Créditos e Aviso Legal — Sacramento RPG" },
    { name: "description", content: "Créditos do compêndio de fã e aviso de direitos autorais." },
  ]}),
  component: Page,
});

function Page() {
  return (
    <div>
      <PageHeader eyebrow="Reconhecimento" title="Créditos & Aviso Legal" subtitle="Honra a quem honra merece." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 max-w-3xl space-y-6">
        <section className="paper-card rounded p-6">
          <h2 className="font-display text-xl uppercase mb-3">Sacramento RPG — Obra Original</h2>
          <p className="text-sm leading-relaxed">
            Criado por <strong>Thiago "Calango" Elias</strong> e <strong>Ramon Mineiro</strong>.<br />
            Publicado pela <strong>Jambô Editora</strong>. Copyright © 2024 — Todos os direitos reservados.
          </p>
          <p className="text-sm mt-3">Compre o livro oficial para apoiar os criadores: <a className="underline text-blood" href="https://www.jamboeditora.com.br" target="_blank" rel="noreferrer">jamboeditora.com.br</a></p>
        </section>
        <section className="wood-card rounded p-6">
          <h2 className="font-display text-xl text-accent uppercase mb-3">Sobre Este Compêndio</h2>
          <p className="text-sm text-foreground/85 leading-relaxed">
            Este site é um <strong>projeto de fã, não-oficial e sem fins lucrativos</strong>, criado para servir como referência rápida para mesas de jogo.
            Os textos aqui são <strong>resumos originais</strong> baseados no material e <strong>não substituem o livro oficial</strong>.
            Se gostou do cenário, compre, divulgue e jogue Sacramento RPG.
          </p>
        </section>
      </div>
    </div>
  );
}
