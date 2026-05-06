import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { useState } from "react";
import { bhLocations } from "@/data/bhLocations";
import mapaBH from "@/assets/mapa-bh.jpg";

export const Route = createFileRoute("/belo-horizonte")({
  head: () => ({ meta: [
    { title: "Belo Horizonte — Sacramento RPG" },
    { name: "description", content: "Belo Horizonte, a fronteira entre civilização e caos. Mapa numerado com 18 pontos icônicos." },
  ]}),
  component: Page,
});

function Page() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <PageHeader eyebrow="A Fronteira · Ano de 1880" title="Belo Horizonte" subtitle="Cidade-trem, cidade-porto, cidade-pólvora. Aqui tudo passa, e tudo deixa marca." />
      <div className="px-4 sm:px-8 lg:px-12 py-8 grid lg:grid-cols-[1fr_400px] gap-6">
        <TransformWrapper minScale={0.5} maxScale={5} initialScale={1} centerOnInit>
          {({ zoomIn, zoomOut, resetTransform }) => (
            <div className="bordered-frame rounded bg-coal relative overflow-hidden h-[75vh]">
              <div className="absolute top-3 right-3 z-10 flex gap-2">
                <button onClick={() => zoomIn()} className="btn-western !p-2"><ZoomIn className="size-4" /></button>
                <button onClick={() => zoomOut()} className="btn-western !p-2"><ZoomOut className="size-4" /></button>
                <button onClick={() => resetTransform()} className="btn-western !p-2"><RotateCcw className="size-4" /></button>
              </div>
              <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
                <img src={mapaBH} alt="Mapa de Belo Horizonte" className="max-w-full max-h-full object-contain select-none" draggable={false} />
              </TransformComponent>
            </div>
          )}
        </TransformWrapper>

        <aside className="space-y-2 max-h-[75vh] overflow-y-auto pr-1">
          {bhLocations.map(l => (
            <button key={l.id}
              onClick={() => setActive(active === l.id ? null : l.id)}
              className={`w-full text-left wood-card rounded p-3 hover:border-accent transition ${active === l.id ? "border-accent" : ""}`}>
              <div className="flex items-start gap-3">
                <span className="font-display text-accent text-lg shrink-0 w-8 text-center bg-coal/80 rounded">{l.id}</span>
                <div className="min-w-0">
                  <h4 className="font-display text-accent uppercase text-sm">{l.name}</h4>
                  {active === l.id && <p className="text-xs text-foreground/80 mt-1">{l.description}</p>}
                </div>
              </div>
            </button>
          ))}
        </aside>
      </div>
    </div>
  );
}
