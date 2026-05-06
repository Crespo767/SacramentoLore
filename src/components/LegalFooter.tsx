export function LegalFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-coal/60 py-10 px-4 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto text-sm text-muted-foreground space-y-3 font-body">
        <p className="font-display text-accent uppercase tracking-wider text-base">Aviso Legal</p>
        <p>
          <strong>Sacramento RPG</strong> é Copyright © Thiago Elias e Ramon Mineiro, publicado pela Jambô Editora.
          Todos os direitos pertencem aos seus respectivos autores e à editora.
        </p>
        <p>
          Este é um <strong>projeto de fã, não-oficial e sem fins lucrativos</strong>, criado apenas como compêndio de referência
          para mesas de jogo. Os textos aqui são <strong>resumos originais</strong> e <strong>não substituem o livro oficial</strong>.
        </p>
        <p>
          Se você gostou do cenário, <strong>compre o livro oficial</strong> para apoiar os criadores e ter acesso a regras completas, lore detalhada e arte de qualidade.
        </p>
        <p className="text-xs opacity-70 pt-3">Feito com poeira, café e respeito pelo Oeste Selvagem brasileiro.</p>
      </div>
    </footer>
  );
}
