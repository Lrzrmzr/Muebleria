"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (nextIndex: number, dir: number) => {
    setDirection(dir);
    setIndex((nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="opiniones" className="scroll-mt-18 py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Opiniones</p>
        <h2 className="mb-16 font-serif text-4xl text-foreground">Lo que dicen nuestros clientes</h2>

        <div className="relative min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction >= 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -40 : 40 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <Quote className="mb-5 text-clay" size={30} />

              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < current.rating ? "fill-brass text-brass" : "text-border"}
                  />
                ))}
              </div>

              <p className="font-serif text-xl leading-relaxed text-foreground md:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-clay/15 font-serif text-lg text-clay">
                  {current.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-foreground">{current.name}</p>
                  <p className="text-xs text-foreground/60">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => goTo(index - 1, -1)}
            aria-label="Opinión anterior"
            className="rounded-full border border-border p-2 text-foreground/70 transition-colors hover:border-clay hover:text-clay"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((testimonial, i) => (
              <button
                key={testimonial.id}
                type="button"
                onClick={() => goTo(i, i > index ? 1 : -1)}
                aria-label={`Ir a la opinión ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === index ? "bg-clay" : "bg-border"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(index + 1, 1)}
            aria-label="Siguiente opinión"
            className="rounded-full border border-border p-2 text-foreground/70 transition-colors hover:border-clay hover:text-clay"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
