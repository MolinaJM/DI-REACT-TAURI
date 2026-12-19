// Clases Tailwind por género — S10: estilos condicionales con contraste AA
export const CLASES_GENERO: Record<string, string> = {
  acción: "border-red-300 bg-red-100 text-red-800",
  comedia: "border-amber-300 bg-amber-100 text-amber-800",
  drama: "border-sky-300 bg-sky-100 text-sky-800",
  terror: "border-violet-300 bg-violet-100 text-violet-800",
  "ciencia-ficción": "border-teal-300 bg-teal-100 text-teal-800",
  romántica: "border-pink-300 bg-pink-100 text-pink-800",
};

export function claseDeGenero(genero: string): string {
  return CLASES_GENERO[genero.toLowerCase()] ?? "border-slate-300 bg-slate-100 text-slate-800";
}
