export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
};

/** Reseñas de ejemplo — sustituir por reseñas reales de Google al integrar el sitio. */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Marisol Hernández",
    role: "Cliente verificado",
    quote:
      "Compramos la sala Belmonte y llegó en menos de dos días. La calidad de la tela es mucho mejor de lo que esperaba por el precio.",
    rating: 5,
  },
  {
    id: "2",
    name: "Ricardo Nava",
    role: "Cliente verificado",
    quote:
      "Pedí el comedor de roble con un mensaje de WhatsApp y me resolvieron todas mis dudas al momento. Muy buen servicio.",
    rating: 5,
  },
  {
    id: "3",
    name: "Alejandra Cortés",
    role: "Cliente verificado",
    quote:
      "El colchón ortopédico me ha ayudado bastante con el dolor de espalda. Además el armado y entrega fueron puntuales.",
    rating: 4,
  },
  {
    id: "4",
    name: "Fernando Islas",
    role: "Cliente frecuente",
    quote:
      "Ya es la tercera vez que compramos aquí, esta vez la recámara para mi hija. Siempre buena madera y buen trato.",
    rating: 5,
  },
];
