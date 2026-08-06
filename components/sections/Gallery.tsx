"use client";

import { motion } from "framer-motion";
import { CATEGORY_ART } from "@/components/illustrations/FurnitureArt";
import { PRODUCTS } from "@/data/products";

const SPOTLIGHT_SLUGS = [
  "sala-belmonte",
  "recamara-cedro",
  "comedor-roble-6",
  "sillon-alameda",
  "colchon-confort-plus",
  "sala-modular-sage",
];

const TINTS = ["bg-clay/12", "bg-sage/16", "bg-walnut/14", "bg-brass/16"];

const SPANS = ["row-span-2", "row-span-1", "row-span-1", "row-span-2", "row-span-1", "row-span-1"];

export function Gallery() {
  const items = SPOTLIGHT_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)!);

  return (
    <section id="galeria" className="scroll-mt-18 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Showroom</p>
          <h2 className="font-serif text-4xl text-foreground">Ambientes que inspiran</h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/70">
            Una muestra de nuestras combinaciones favoritas de piezas y acabados.
          </p>
        </div>

        <div className="grid auto-rows-[160px] grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((product, i) => {
            const Art = CATEGORY_ART[product.art];
            return (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl ${TINTS[i % TINTS.length]} ${SPANS[i]}`}
              >
                <div className="flex h-full items-center justify-center p-6">
                  <Art className="h-full w-full max-w-[220px] transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">{product.name}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
