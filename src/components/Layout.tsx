import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Search, Home, BookOpen, Mountain, MapIcon, Building2, Users, Sword, UserPlus, Sparkles, Compass, ScrollText, Gavel, Shield, Backpack, Crown, Image as ImageIcon, FileText, ArrowUp } from "lucide-react";

const navItems = [
  { to: "/", label: "Início", icon: Home },
  { to: "/sobre", label: "O que é Sacramento", icon: BookOpen },
  { to: "/oeste-selvagem", label: "O Oeste Selvagem", icon: Mountain },
  { to: "/mapa", label: "Mapa do Oeste", icon: MapIcon },
  { to: "/belo-horizonte", label: "Belo Horizonte", icon: Building2 },
  { to: "/cidades", label: "Cidades e Regiões", icon: Compass },
  { to: "/gangues", label: "Gangues e Facções", icon: Users },
  { to: "/criacao", label: "Criação de Personagem", icon: UserPlus },
  { to: "/atributos", label: "Atributos e Antecedentes", icon: Sparkles },
  { to: "/habilidades", label: "Habilidades", icon: Sword },
  { to: "/redencao", label: "Trilhas de Redenção", icon: ScrollText },
  { to: "/regras", label: "Regras Rápidas", icon: FileText },
  { to: "/cartas-sina", label: "Cartas de Sina", icon: Sparkles },
  { to: "/combate", label: "Combate e Duelos", icon: Sword },
  { to: "/bando", label: "Bando e Base", icon: Shield },
  { to: "/equipamentos", label: "Equipamentos", icon: Backpack },
  { to: "/juiz", label: "Guia do Juiz", icon: Gavel },
  { to: "/galeria", label: "Galeria", icon: ImageIcon },
  { to: "/creditos", label: "Créditos e Aviso Legal", icon: Crown },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });

  useEffect(() => {
    if (path !== "/") localStorage.setItem("sacramento:lastSection", path);
    setOpen(false);
    window.scrollTo(0, 0);
  }, [path]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex w-full">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex flex-col w-72 border-r border-border bg-sidebar/95 backdrop-blur sticky top-0 h-screen overflow-y-auto">
        <SidebarBrand />
        <NavList />
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-sidebar/95 backdrop-blur border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="font-display text-lg text-accent uppercase tracking-wider">Sacramento</Link>
          <button onClick={() => setOpen(o => !o)} className="text-accent p-2" aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="border-t border-border max-h-[80vh] overflow-y-auto">
            <NavList />
          </div>
        )}
      </div>

      <main className="flex-1 min-w-0 lg:pt-0 pt-16">
        {children}
      </main>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 btn-western !p-3 rounded-full"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </div>
  );

  function SidebarBrand() {
    return (
      <div className="p-5 border-b border-border">
        <Link to="/" className="block">
          <h1 className="font-display text-2xl text-accent uppercase tracking-wider glow-text">Sacramento</h1>
          <p className="text-xs text-muted-foreground mt-1 font-body italic">Compêndio do Oeste Selvagem</p>
        </Link>
        <SearchBox />
      </div>
    );
  }

  function SearchBox() {
    return (
      <Link to="/busca" className="mt-4 flex items-center gap-2 px-3 py-2 bg-input border border-border rounded text-sm text-muted-foreground hover:border-accent transition">
        <Search className="size-4" />
        <span>Buscar no compêndio…</span>
      </Link>
    );
  }

  function NavList() {
    return (
      <nav className="flex-1 p-3 space-y-0.5">
        {navItems.map(item => {
          const Icon = item.icon;
          const active = path === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2 rounded text-sm transition-all ${
                active
                  ? "bg-primary/20 text-accent border-l-2 border-accent font-medium"
                  : "text-foreground/80 hover:bg-sidebar-accent hover:text-accent"
              }`}
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }
}
