export const SITE = {
  name: "Mueblería",
  tagline: "Amuebla tu hogar con estilo",
  city: "Tu Ciudad",
  address: "Av. Principal #123, Tu Ciudad, Tu Estado, C.P. 00000",
  // Campos estructurados para JSON-LD (schema.org) — edítalos junto con "address" de arriba.
  addressParts: {
    street: "Av. Principal #123",
    city: "Tu Ciudad",
    state: "Tu Estado",
    zip: "00000",
    country: "MX",
  },
  // Formato E.164 sin "+" ni espacios, requerido por los enlaces wa.me.
  // Placeholder: reemplaza con el número real de WhatsApp del negocio.
  whatsappNumber: "521234567890",
  phoneDisplay: "+52 1 234 567 890",
  hours: [
    { day: "Lunes a viernes", time: "10:00 – 19:00" },
    { day: "Sábado", time: "10:00 – 17:00" },
    { day: "Domingo", time: "Cerrado" },
  ],
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
  },
  // Vista genérica sin marcador: sustitúyela por la ubicación real
  // (openstreetmap.org > Compartir > HTML embebido).
  mapEmbedSrc:
    "https://www.openstreetmap.org/export/embed.html?bbox=-99.3%2C19.2%2C-98.9%2C19.6&layer=mapnik",
} as const;
