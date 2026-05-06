import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Layout } from "@/components/Layout";
import { LegalFooter } from "@/components/LegalFooter";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-accent glow-text">404</h1>
        <h2 className="mt-4 text-xl font-display text-foreground uppercase">Trilha sem fim</h2>
        <p className="mt-2 text-sm text-muted-foreground">Esse caminho não consta no mapa, parceiro.</p>
        <div className="mt-6">
          <Link to="/" className="btn-western">Voltar ao acampamento</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sacramento RPG — Compêndio do Oeste Selvagem" },
      { name: "description", content: "Compêndio de fã para Sacramento RPG: cidades, gangues, regras, mapas e trilhas de redenção do Oeste Selvagem brasileiro." },
      { name: "author", content: "Compêndio de Fã — Sacramento RPG" },
      { property: "og:title", content: "Sacramento RPG — Compêndio do Oeste Selvagem" },
      { property: "og:description", content: "Guia visual de fã para o RPG de velho oeste à brasileira." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Rye&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <Layout>
      <Outlet />
      <LegalFooter />
    </Layout>
  );
}
