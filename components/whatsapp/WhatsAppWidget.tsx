"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { SITE } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type QuickReply = {
  label: string;
  onSelect: () => void;
};

/**
 * "Bot" de WhatsApp 100% gratuito: son respuestas rápidas que arman un
 * enlace wa.me (click-to-chat oficial de Meta) con el mensaje ya redactado.
 * No requiere backend ni llaves de API y funciona para cualquier visitante,
 * a diferencia de servicios de un solo destinatario como CallMeBot.
 */
export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const openWhatsApp = (message: string) => {
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const quickReplies: QuickReply[] = [
    { label: "Ver catálogo de muebles", onSelect: () => scrollTo("catalogo") },
    { label: "Cotizar un mueble", onSelect: () => openWhatsApp("Hola, quiero cotizar un mueble.") },
    { label: "Horario y ubicación", onSelect: () => scrollTo("contacto") },
    {
      label: "Hablar con un asesor",
      onSelect: () => openWhatsApp(`Hola, quisiera hablar con un asesor de ${SITE.name}.`),
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[70] flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-[300px] overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
          >
            <div className="flex items-center gap-3 bg-sage px-4 py-3.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <WhatsAppIcon size={18} />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-medium">{SITE.name}</p>
                <p className="flex items-center gap-1.5 text-xs text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Normalmente responde en minutos
                </p>
              </div>
            </div>

            <div className="space-y-3 p-4">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2.5 text-sm text-foreground">
                ¡Hola! 👋 Soy el asistente de {SITE.name}. ¿En qué te ayudo hoy?
              </div>

              <div className="flex flex-col gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply.label}
                    type="button"
                    onClick={reply.onSelect}
                    className="rounded-full border border-border px-3.5 py-2 text-left text-sm text-foreground/80 transition-colors hover:border-sage hover:text-sage"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>

              <p className="pt-1 text-center text-[11px] text-foreground/40">
                Se abrirá WhatsApp en una nueva pestaña
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat de WhatsApp"}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {!isOpen && (
          <motion.span
            className="absolute inset-0 rounded-full bg-sage"
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        )}
        {isOpen ? <X size={22} /> : <MessageCircle size={24} />}
      </motion.button>

      <a href={`tel:+${SITE.whatsappNumber}`} className="sr-only">
        Llamar a {SITE.name}
      </a>
    </div>
  );
}
