"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";
import type { FurnitureModelId } from "@/components/three/Scene";

const Scene = dynamic(
  () => import("@/components/three/Scene").then((mod) => mod.Scene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-sm text-foreground/50">
        Cargando modelo 3D...
      </div>
    ),
  }
);

const MODELS: Array<{ id: FurnitureModelId; label: string }> = [
  { id: "sofa", label: "Sala" },
  { id: "chair", label: "Silla" },
  { id: "table", label: "Mesa" },
];

const COLORS = [
  { name: "Terracota", hex: "#c1613f" },
  { name: "Nogal", hex: "#6b4426" },
  { name: "Salvia", hex: "#7c8b6f" },
  { name: "Grafito", hex: "#3c362f" },
  { name: "Blanco hueso", hex: "#efe7da" },
];

export function Visualizer3D() {
  const [modelId, setModelId] = useState<FurnitureModelId>("sofa");
  const [color, setColor] = useState(COLORS[0].hex);

  return (
    <section id="visualizador" className="scroll-mt-18 bg-secondary/50 py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Explora en 3D</p>
          <h2 className="font-serif text-4xl text-foreground">Visualizador interactivo</h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            Arrastra para rotar, desplázate para hacer zoom y cambia el tono
            para imaginar la pieza en tu espacio.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap justify-center gap-3">
          {MODELS.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => setModelId(model.id)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm transition-colors",
                modelId === model.id
                  ? "border-clay bg-clay text-white"
                  : "border-border text-foreground/70 hover:border-clay hover:text-clay"
              )}
            >
              {model.label}
            </button>
          ))}
        </div>

        <div className="h-[440px] w-full overflow-hidden rounded-3xl border border-border bg-background">
          <Scene modelId={modelId} color={color} />
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              aria-label={c.name}
              onClick={() => setColor(c.hex)}
              className={cn(
                "h-9 w-9 rounded-full border-2 transition-transform hover:scale-110",
                color === c.hex ? "border-clay" : "border-transparent"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
