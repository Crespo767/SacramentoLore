import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { useState } from "react";
import { locations } from "@/data/locations";
import mapaOeste from "@/assets/mapa-oeste.jpg";

export const Route = createFileRoute("/mapa")({
  head: () => ({ meta: [
    { title: "Mapa do Oeste Selvagem — Sacramento RPG" },
    { name: "description", content: "Mapa interativo do Oeste Selvagem com todos os locais conhecidos do cenário." },
  ]}),
  component: Page,
});

function Page() {
  const [filter, setFilter] = useState("");
  const filtered = locations.filter(l => l.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <PageHeader eyebrow="Cartografia" title="Mapa do Oeste" subtitle="Use o zoom para explorar. Clique nos cards ao lado para conhecer cada local." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid lg:grid-cols-[1fr_360px] gap-6">
        <TransformWrapper minScale={0.5} maxScale={5} initialScale={1} centerOnInit>
          {({ zoomIn, zoomOut, resetTransform }) => (
            <div className="bordered-frame rounded bg-coal relative overflow-hidden h-[70vh]">
              <div className="absolute top-3 right-3 z-10 flex gap-2">
                <button onClick={() => zoomIn()} className="btn-western !p-2" aria-label="Zoom in"><ZoomIn className="size-4" /></button>
                <button onClick={() => zoomOut()} className="btn-western !p-2" aria-label="Zoom out"><ZoomOut className="size-4" /></button>
                <button onClick={() => resetTransform()} className="btn-western !p-2" aria-label="Reset"><RotateCcw className="size-4" /></button>
              </div>
              <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                <img src={mapaOeste} alt="Mapa do Oeste Selvagem" className="max-w-full max-h-full object-contain select-none" draggable={false} />
              </TransformComponent>
            </div>
          )}
        </TransformWrapper>

        <aside className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
          <input
            value={filter}
            onChange={e => setFilter(e.target.value)}
            placeholder="Filtrar locais…"
            className="w-full bg-input border border-border rounded px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
          {filtered.map(l => (
            <div key={l.slug} className="wood-card rounded p-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-accent uppercase text-sm">{l.name}</h4>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border px-2 py-0.5 rounded">{l.type}</span>
              </div>
              <p className="text-xs text-foreground/75 mt-2">{l.summary}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
