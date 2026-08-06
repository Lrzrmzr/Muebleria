import type { CategoryArtKey } from "@/components/illustrations/FurnitureArt";

export type ProductCategory = "Salas" | "Sillas" | "Comedores" | "Recámaras" | "Colchones";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  art: CategoryArtKey;
  priceFrom: number;
  description: string;
  details: string[];
  finishes: string[];
};

export const CATEGORY_FILTERS: Array<ProductCategory | "Todos"> = [
  "Todos",
  "Salas",
  "Sillas",
  "Comedores",
  "Recámaras",
  "Colchones",
];

export const PRODUCTS: Product[] = [
  {
    slug: "sala-belmonte",
    name: "Sala Belmonte",
    category: "Salas",
    art: "salas",
    priceFrom: 12999,
    description:
      "Sofá de 3 plazas con estructura de madera sólida y cojines de espuma de alta densidad.",
    details: ["3 plazas", "Estructura de pino tratado", "Tapiz resistente a manchas"],
    finishes: ["Terracota", "Salvia", "Lino", "Grafito"],
  },
  {
    slug: "sillon-alameda",
    name: "Sillón Alameda",
    category: "Sillas",
    art: "sillas",
    priceFrom: 4599,
    description: "Sillón individual reclinable, ideal para lectura o esquinas de descanso.",
    details: ["Reclinado manual", "Patas de nogal macizo", "Cojín desenfundable"],
    finishes: ["Nogal", "Terracota", "Salvia"],
  },
  {
    slug: "comedor-roble-6",
    name: "Comedor Roble 6 plazas",
    category: "Comedores",
    art: "comedores",
    priceFrom: 15999,
    description: "Mesa de roble macizo con 6 sillas tapizadas, acabado mate resistente a rayones.",
    details: ["6 sillas incluidas", "Superficie de roble macizo", "Barniz mate anti-rayones"],
    finishes: ["Roble claro", "Nogal", "Cerezo"],
  },
  {
    slug: "recamara-cedro",
    name: "Recámara Cedro",
    category: "Recámaras",
    art: "recamaras",
    priceFrom: 10999,
    description: "Cama matrimonial con cabecera tapizada y buró a juego en cedro rojo.",
    details: ["Cabecera tapizada", "Base con cajones", "Incluye 1 buró"],
    finishes: ["Cerezo", "Blanco hueso", "Grafito"],
  },
  {
    slug: "colchon-confort-plus",
    name: "Colchón Confort Plus",
    category: "Colchones",
    art: "colchones",
    priceFrom: 5999,
    description: "Colchón híbrido de espuma viscoelástica y resortes embolsados, soporte medio.",
    details: ["Soporte medio", "Espuma viscoelástica", "10 años de garantía"],
    finishes: ["Blanco hueso", "Lino"],
  },
  {
    slug: "sala-modular-sage",
    name: "Sala Modular Sage",
    category: "Salas",
    art: "salas",
    priceFrom: 16999,
    description: "Seccional modular en L, perfecta para espacios abiertos y familias grandes.",
    details: ["Configuración en L", "Módulos intercambiables", "Tapiz salvia antimanchas"],
    finishes: ["Salvia", "Lino", "Terracota"],
  },
  {
    slug: "silla-nogal-trenzada",
    name: "Silla Nogal Trenzada",
    category: "Sillas",
    art: "sillas",
    priceFrom: 1899,
    description: "Silla de comedor individual con asiento trenzado a mano y patas de nogal.",
    details: ["Asiento trenzado a mano", "Nogal macizo", "Se vende por pieza"],
    finishes: ["Nogal", "Roble claro"],
  },
  {
    slug: "comedor-bistro-urbano",
    name: "Comedor Bistró Urbano",
    category: "Comedores",
    art: "comedores",
    priceFrom: 7499,
    description: "Comedor compacto de 4 plazas, ideal para departamentos y espacios reducidos.",
    details: ["4 plazas", "Diseño compacto", "Fácil ensamblaje"],
    finishes: ["Grafito", "Blanco hueso"],
  },
  {
    slug: "recamara-minimal-blanco",
    name: "Recámara Minimal Blanco",
    category: "Recámaras",
    art: "recamaras",
    priceFrom: 9499,
    description: "Cama plataforma de líneas limpias con acabado blanco hueso mate.",
    details: ["Estilo minimalista", "Sin necesidad de box spring", "Incluye 2 burós"],
    finishes: ["Blanco hueso", "Roble claro"],
  },
  {
    slug: "colchon-firme-ortopedico",
    name: "Colchón Firme Ortopédico",
    category: "Colchones",
    art: "colchones",
    priceFrom: 6999,
    description: "Soporte firme recomendado para descanso ortopédico y espalda baja.",
    details: ["Soporte firme", "Núcleo de resortes reforzado", "Funda hipoalergénica"],
    finishes: ["Blanco hueso", "Grafito"],
  },
];
