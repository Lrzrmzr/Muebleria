"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { CATEGORY_ART } from "@/components/illustrations/FurnitureArt";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { MATERIALS } from "@/data/materials";
import type { Product } from "@/data/products";
import { shade } from "@/lib/color";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const ANGLES = [
  { id: "frente", label: "Frente", transform: "none" },
  { id: "angulo", label: "Ángulo", transform: "rotateY(-24deg) rotateX(6deg) scale(0.96)" },
  { id: "detalle", label: "Detalle", transform: "scale(1.4)" },
] as const;

export function ProductPreviewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [angle, setAngle] = useState<(typeof ANGLES)[number]["id"]>("frente");
  const [finish, setFinish] = useState<string>(product?.finishes[0] ?? "");

  useEffect(() => {
    if (product) {
      setFinish(product.finishes[0]);
      setAngle("frente");
    }
  }, [product]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!product) return null;

  const Art = CATEGORY_ART[product.art];
  const swatch = MATERIALS.find((m) => m.name === finish)?.swatch ?? "#c1613f";
  const activeAngle = ANGLES.find((a) => a.id === angle)!;

  const message = `Hola, me interesa el ${product.name} en acabado ${finish}. ¿Me pueden dar más información y precio?`;

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2"
          >
            <div className="relative flex flex-col bg-secondary/70 p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 text-foreground/70 hover:text-clay md:hidden"
              >
                <X size={18} />
              </button>

              <div style={{ perspective: 900 }} className="flex flex-1 items-center justify-center py-6">
                <div
                  style={{ transform: activeAngle.transform, transition: "transform 0.5s ease" }}
                >
                  <Art
                    className="h-48 w-64"
                    base={swatch}
                    accent={shade(swatch, 0.22)}
                    shadow={shade(swatch, 0.4)}
                  />
                </div>
              </div>

              <div className="flex justify-center gap-2">
                {ANGLES.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAngle(a.id)}
                    className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                      angle === a.id
                        ? "border-clay bg-clay text-white"
                        : "border-border text-foreground/60 hover:border-clay hover:text-clay"
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col p-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar"
                className="absolute right-6 top-6 hidden h-9 w-9 items-center justify-center rounded-full text-foreground/50 hover:text-clay md:flex"
              >
                <X size={18} />
              </button>

              <p className="text-xs uppercase tracking-wide text-clay">{product.category}</p>
              <h3 className="mt-1 font-serif text-2xl text-foreground">{product.name}</h3>
              <p className="mt-3 text-sm text-foreground/70">{product.description}</p>

              <ul className="mt-5 space-y-2">
                {product.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 text-sm text-foreground/70">
                    <Check size={16} className="mt-0.5 shrink-0 text-sage" />
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="mb-3 text-xs uppercase tracking-wide text-foreground/50">
                  Acabado: <span className="text-foreground">{finish}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((finishName) => {
                    const materialSwatch =
                      MATERIALS.find((m) => m.name === finishName)?.swatch ?? "#ccc";
                    return (
                      <button
                        key={finishName}
                        type="button"
                        aria-label={finishName}
                        onClick={() => setFinish(finishName)}
                        className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                          finish === finishName ? "border-clay" : "border-transparent"
                        }`}
                        style={{ backgroundColor: materialSwatch }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <div>
                  <p className="text-xs text-foreground/50">Desde</p>
                  <p className="font-serif text-2xl text-foreground">
                    ${product.priceFrom.toLocaleString("es-MX")} MXN
                  </p>
                </div>
                <a
                  href={buildWhatsAppLink(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                >
                  <WhatsAppIcon size={17} />
                  Cotizar
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
