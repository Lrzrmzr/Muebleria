import { SITE } from "@/data/site";

/**
 * wa.me es el enlace oficial de click-to-chat de WhatsApp: gratuito, sin
 * llaves de API ni backend, y funciona para cualquier visitante. Es la base
 * de todo el "bot" de WhatsApp del sitio (widget flotante + formulario).
 */
export function buildWhatsAppLink(message: string, number: string = SITE.whatsappNumber) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}
