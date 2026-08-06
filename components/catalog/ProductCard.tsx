"use client";

import { motion } from "framer-motion";
import { CATEGORY_ART } from "@/components/illustrations/FurnitureArt";
import type { Product } from "@/data/products";

export function ProductCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const Art = CATEGORY_ART[product.art];

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={() => onSelect(product)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-clay"
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-secondary/70 p-6">
        <Art className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-5">
        <p className="text-xs uppercase tracking-wide text-clay">{product.category}</p>
        <h3 className="font-serif text-lg text-foreground">{product.name}</h3>
        <p className="mt-1 text-sm text-foreground/60">
          Desde{" "}
          <span className="font-medium text-foreground">
            ${product.priceFrom.toLocaleString("es-MX")} MXN
          </span>
        </p>
      </div>
    </motion.button>
  );
}
