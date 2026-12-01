import type { SistemaCoche } from "../tipos.ts";

// Ejercicio 3: implementa este componente a partir de la interfaz de props.
// NOTA: App.tsx ya envuelve este componente en <section className="resumen-secciones">;
// tu componente NO debe repetir ese contenedor (evita secciones duplicadas).
// Ejercicio 6: App.tsx muestra al final de la pantalla el valor de la función dada de abajo
// (la función ya está aquí: no la borres ni la modifiques; App se encarga de mostrarla).
export interface ResumenSeccionesProps {
  readonly sistemas: readonly SistemaCoche[];
}

// Función DADA para el Ejercicio 6: deliberadamente costosa. No la borres ni la modifiques.
export function calcularCargaResumen(sistemas: readonly SistemaCoche[]): number {
  let carga = 0;
  for (let i = 0; i < 1000000; i += 1) {
    carga += sistemas.length * 0.000001;
  }
  return Number(carga.toFixed(2));
}
