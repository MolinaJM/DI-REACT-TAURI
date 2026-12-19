import type { Pelicula } from "../tipos.ts";
import { claseDeGenero } from "../colorGenero.ts";
import { Boton } from "./Boton.tsx";

interface PeliculaCardProps {
  pelicula: Pelicula;
  onEditar: (pelicula: Pelicula) => void;
  onBorrar: (id: number) => void;
}

// Tarjeta de película: la misma ficha que la tabla, pero apilada — §16.6 + Tailwind §S10
export function PeliculaCard({ pelicula, onEditar, onBorrar }: PeliculaCardProps) {
  return (
    <article className="flex flex-col gap-1 rounded-lg border border-slate-300 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-900">{pelicula.titulo}</h3>
      <span className="text-sm text-slate-500">{pelicula.anio}</span>
      <span
        className={`inline-flex self-start items-center rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase ${claseDeGenero(
          pelicula.genero.toLowerCase()
        )}`}
      >
        {pelicula.genero}
      </span>
      <span className="text-sm text-slate-700">{pelicula.director}</span>
      <span className="text-sm text-slate-700">★ {pelicula.puntuacion.toFixed(1)}</span>
      <div className="mt-auto flex gap-2">
        <Boton variante="primary" tamano="sm" onClick={() => onEditar(pelicula)}>
          Editar
        </Boton>
        <Boton variante="danger" tamano="sm" onClick={() => onBorrar(pelicula.id)}>
          Borrar
        </Boton>
      </div>
    </article>
  );
}
