import type { SistemaCoche } from "../tipos.ts";

// ★
// Ejercicio 4: implementa este componente a partir de la interfaz de props.
// Usa <article className="tarjeta-sistema"> como contenedor en el retorno del componente.
export interface TarjetaSistemaProps {
  readonly sistema: SistemaCoche;
  readonly onAlternarPrioridad: (id: string) => void;
  readonly onActivarRespaldo: (id: string) => void;
}
