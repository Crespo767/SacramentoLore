import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronRight, Map, BookOpen, Sparkles } from "lucide-react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sacramento RPG — Compêndio do Oeste Selvagem" },
      { name: "description", content: "Guia visual de fã para Sacramento RPG: explore cidades, gangues, regras, mapas e trilhas de redenção do faroeste brasileiro." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <img src={hero} alt="Pistoleiro ao pôr do sol" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        <div className="dust-particles" />

        <div className="relative z-10 px-6 sm:px-12 lg:px-20 max-w-5xl">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-display text-accent uppercase tracking-[0.4em] text-xs sm:text-sm mb-4">
            Compêndio de Fã · Não Oficial
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="font-western text-5xl sm:text-7xl lg:text-8xl text-paper glow-text leading-none">
            Sacramento RPG
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }}
            className="mt-4 text-xl sm:text-2xl text-accent font-display uppercase tracking-wider">
            Compêndio do Oeste Selvagem
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}
            className="mt-6 max-w-2xl text-foreground/85 text-base sm:text-lg italic font-body">
            Um guia visual de fã para explorar cidades, gangues, regras, mapas e trilhas de redenção
            do faroeste brasileiro de Minas Gerais — poeira, pólvora e fé.
          </motion.p>

          <motion.blockquote initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
            className="mt-8 border-l-2 border-accent pl-4 max-w-xl font-body italic text-foreground/90">
            "Manda quem pode, obedece quem tem medo. Mas eu não vejo medo nos seus olhos, vejo?"
          </motion.blockquote>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-3">
            <Link to="/oeste-selvagem" className="btn-western"><Map className="size-4" /> Explorar o Oeste</Link>
            <Link to="/regras" className="btn-ghost-western"><BookOpen className="size-4" /> Ver Regras Rápidas</Link>
            <Link to="/mapa" className="btn-ghost-western"><Sparkles className="size-4" /> Abrir Mapas</Link>
          </motion.div>
        </div>
      </section>

      {/* Quick highlights */}
      <section className="px-6 sm:px-12 lg:px-20 py-16">
        <div className="ornament-divider mb-10"><span className="font-western text-accent text-xl">★</span></div>
        <h2 className="font-display text-3xl sm:text-4xl text-accent uppercase mb-2">Bem-vindo ao Oeste</h2>
        <p className="text-muted-foreground italic max-w-2xl mb-10">Navegue pelas seções como quem cruza o sertão: devagar, atento, com a mão no coldre.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { to: "/sobre", title: "O que é Sacramento", desc: "RPG de velho oeste à brasileira, com dilemas morais e dado de seis." },
            { to: "/mapa", title: "Mapa do Oeste", desc: "Cidades, sertões, perigos e lendas espalhados pelo continente." },
            { to: "/belo-horizonte", title: "Belo Horizonte", desc: "A fronteira entre civilização e caos. 18 pontos numerados." },
            { to: "/redencao", title: "Trilhas de Redenção", desc: "Seis caminhos narrativos com seus passos de queda e perdão." },
            { to: "/habilidades", title: "Habilidades", desc: "Combate e profissão. Do gatilho rápido ao charme certeiro." },
            { to: "/galeria", title: "Galeria", desc: "Mapas, capas e artes do universo Sacramento." },
          ].map(c => (
            <Link key={c.to} to={c.to} className="wood-card rounded p-6 group hover:border-accent transition-all">
              <h3 className="font-display text-xl text-accent uppercase mb-2 group-hover:glow-text transition">{c.title}</h3>
              <p className="text-foreground/75 text-sm">{c.desc}</p>
              <div className="mt-4 flex items-center gap-1 text-accent text-sm font-display uppercase tracking-wider">
                Entrar <ChevronRight className="size-4 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
