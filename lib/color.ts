/** Oscurece un color hex un porcentaje dado, para derivar tonos de sombra/acento a partir de un solo swatch. */
export function shade(hex: string, percent: number) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, Math.round(((num >> 16) & 0xff) * (1 - percent))));
  const g = Math.max(0, Math.min(255, Math.round(((num >> 8) & 0xff) * (1 - percent))));
  const b = Math.max(0, Math.min(255, Math.round((num & 0xff) * (1 - percent))));
  return `rgb(${r}, ${g}, ${b})`;
}
