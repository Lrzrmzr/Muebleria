"use client";

import { motion, type Variants } from "framer-motion";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { RoomScene } from "@/components/illustrations/RoomScene";
import { SITE } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const MATERIALS = [
  "Nogal macizo",
  "Roble natural",
  "Lino belga",
  "Terciopelo",
  "Latón cepillado",
  "Cedro rojo",
];

const STATS = [
  { value: "15+", label: "Años amueblando hogares" },
  { value: "3,000+", label: "Familias atendidas" },
  { value: "48h", label: "Entrega local" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,var(--clay)_0%,transparent_38%),radial-gradient(circle_at_85%_60%,var(--sage)_0%,transparent_45%)] opacity-[0.09]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-16 pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.p
            variants={itemVariants}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-clay/30 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-clay"
          >
            Tienda de muebles · {SITE.city}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl leading-[1.05] tracking-tight text-foreground md:text-6xl"
          >
            Muebles con carácter para casas que se sienten como hogar
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-6 max-w-lg text-lg text-foreground/70">
            Salas, comedores, recámaras y colchones hechos para durar.
            Visualízalos antes de comprar y cotiza al instante por WhatsApp,
            sin filas ni esperas.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#catalogo"
              className="inline-block rounded-full bg-clay px-8 py-3.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:opacity-95"
            >
              Ver catálogo
            </a>
            <a
              href={buildWhatsAppLink("Hola, quiero cotizar unos muebles.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-sage hover:text-sage"
            >
              <WhatsAppIcon size={17} />
              Cotizar por WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl text-clay">{stat.value}</p>
                <p className="mt-1 text-xs leading-snug text-foreground/60">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <RoomScene className="w-full" />
        </motion.div>
      </div>

      <div className="overflow-hidden border-y border-border bg-secondary/60 py-3">
        <div className="flex w-max animate-marquee gap-10 text-sm text-foreground/50">
          {[...MATERIALS, ...MATERIALS].map((material, i) => (
            <span key={`${material}-${i}`} className="flex items-center gap-10">
              {material}
              <span className="text-clay/50">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
