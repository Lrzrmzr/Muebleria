"use client";

import { motion } from "framer-motion";
import { Award, Hammer, ShieldCheck, Truck } from "lucide-react";
import { MATERIALS } from "@/data/materials";
import { SITE } from "@/data/site";

const VALUES = [
  {
    icon: Hammer,
    title: "Hecho a medida",
    description: "Ajustamos medidas y acabados a tu espacio, sin costo extra por personalización.",
  },
  {
    icon: Award,
    title: "Calidad probada",
    description: "Maderas sólidas y tapicería reforzada, seleccionadas para el uso diario.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía real",
    description: "12 meses de garantía en estructura sobre todas nuestras líneas de muebles.",
  },
  {
    icon: Truck,
    title: "Entrega local",
    description: "Entrega e instalación en tu ciudad y zonas cercanas en menos de 48 horas.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="scroll-mt-18 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Nosotros</p>
            <h2 className="font-serif text-4xl leading-tight text-foreground">
              Más de 15 años amueblando casas mexicanas
            </h2>
            <p className="mt-6 text-foreground/70">
              {SITE.name} nació como un taller familiar dedicado a la
              carpintería. Hoy seguimos fabricando y seleccionando cada
              pieza con el mismo criterio: muebles honestos, cómodos y
              construidos para durar generaciones, no solo temporadas.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {VALUES.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay/10">
                    <value.icon className="h-5 w-5 text-clay" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{value.title}</p>
                    <p className="mt-1 text-sm text-foreground/60">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="rounded-3xl border border-border bg-card p-8">
              <p className="mb-1 text-sm uppercase tracking-[0.2em] text-clay">
                Acabados disponibles
              </p>
              <p className="mb-6 text-sm text-foreground/60">
                Elige el tono de madera o tela para cualquier pieza del
                catálogo al momento de cotizar.
              </p>
              <div className="grid grid-cols-4 gap-4">
                {MATERIALS.map((material, i) => (
                  <motion.div
                    key={material.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <span
                      className="h-12 w-12 rounded-full border border-border/60 shadow-sm"
                      style={{ backgroundColor: material.swatch }}
                      aria-hidden
                    />
                    <span className="text-center text-[11px] leading-tight text-foreground/60">
                      {material.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
