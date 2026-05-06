export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <header className="px-4 sm:px-8 lg:px-12 pt-10 pb-6 border-b border-border/60 bg-gradient-to-b from-card/40 to-transparent">
      {eyebrow && <p className="text-xs uppercase tracking-[0.3em] text-accent/80 mb-2 font-display">{eyebrow}</p>}
      <h1 className="font-display text-4xl md:text-5xl text-accent glow-text uppercase">{title}</h1>
      {subtitle && <p className="mt-3 text-foreground/80 max-w-3xl font-body text-lg italic">{subtitle}</p>}
      <div className="ornament-divider mt-6"><span className="text-accent">✦</span></div>
    </header>
  );
}
