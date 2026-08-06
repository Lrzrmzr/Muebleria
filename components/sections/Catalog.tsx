"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CATEGORY_FILTERS, PRODUCTS, type Product, type ProductCategory } from "@/data/products";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductPreviewModal } from "@/components/catalog/ProductPreviewModal";

export function Catalog() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory | "Todos">("Todos");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered =
    activeFilter === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <section id="catalogo" className="scroll-mt-18 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Catálogo</p>
          <h2 className="font-serif text-4xl text-foreground">Muebles para cada rincón</h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            Elige una pieza, cambia el acabado y revisa distintos ángulos antes
            de cotizar por WhatsApp.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CATEGORY_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm transition-colors",
                activeFilter === filter
                  ? "border-clay bg-clay text-white"
                  : "border-border text-foreground/70 hover:border-clay hover:text-clay"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} onSelect={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProductPreviewModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
