"use client";

import { useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { CATEGORY_FILTERS } from "@/data/products";
import { SITE } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    category: "Salas",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      `Hola, soy ${form.name || "un cliente interesado"}.`,
      `Me interesa: ${form.category}.`,
      form.message ? `Detalles: ${form.message}` : null,
    ].filter(Boolean);

    window.open(buildWhatsAppLink(lines.join(" "), SITE.whatsappNumber), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="scroll-mt-18 py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-clay">Contacto</p>
          <h2 className="font-serif text-4xl text-foreground">Cotiza tus muebles hoy mismo</h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay/10">
                  <MapPin className="h-5 w-5 text-clay" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">Dirección</p>
                  <p className="text-foreground">{SITE.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay/10">
                  <Phone className="h-5 w-5 text-clay" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">Teléfono / WhatsApp</p>
                  <a href={`tel:+${SITE.whatsappNumber}`} className="text-foreground hover:text-clay">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-clay/10">
                  <Clock className="h-5 w-5 text-clay" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">Horario</p>
                  {SITE.hours.map((h) => (
                    <p key={h.day} className="text-foreground">
                      {h.day}: <span className="text-foreground/70">{h.time}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border">
              <iframe
                src={SITE.mapEmbedSrc}
                title={`Ubicación de ${SITE.name}`}
                loading="lazy"
                className="h-56 w-full"
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8"
          >
            <p className="text-sm text-foreground/60">
              Cuéntanos qué necesitas y te contestamos directo por WhatsApp,
              sin registrarte ni esperar un correo.
            </p>

            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground/80">
                Nombre
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Tu nombre"
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-clay focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-medium text-foreground/80">
                Me interesa
              </label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground focus:border-clay focus:outline-none"
              >
                {CATEGORY_FILTERS.filter((c) => c !== "Todos").map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground/80">
                Mensaje (opcional)
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Medidas, colores, presupuesto..."
                className="w-full resize-none rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/40 focus:border-clay focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-md bg-sage py-3 font-medium text-white transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon size={18} />
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
