import type { Pelicula } from "../tipos.ts";
import { claseDeGenero } from "../colorGenero.ts";
import { Boton } from "./Boton.tsx";

interface PeliculaRowProps {
  pelicula: Pelicula;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

// Fila de la tabla — §13.8 (Boton de §16.3) + Tailwind §S10
export function PeliculaRow({ pelicula, indice, onEditar, onBorrar }: PeliculaRowProps) {
  return (
    <tr
      className={`transition-colors ${indice % 2 === 1 ? "bg-blue-50" : "bg-white"} hover:bg-blue-100`}
    >
      <td className="px-4 py-2.5 text-slate-500">{indice + 1}</td>
      <td className="px-4 py-2.5 font-medium text-slate-900">{pelicula.titulo}</td>
      <td className="px-4 py-2.5">
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium uppercase ${claseDeGenero(
            pelicula.genero.toLowerCase()
          )}`}
        >
          {pelicula.genero}
        </span>
      </td>
      <td className="px-4 py-2.5 text-slate-700">{pelicula.anio}</td>
      <td className="px-4 py-2.5 text-slate-700">{pelicula.director}</td>
      <td className="px-4 py-2.5 text-slate-700">{pelicula.puntuacion.toFixed(1)}</td>
      <td className="px-4 py-2.5">
        <div className="flex justify-end gap-2">
          <Boton variante="primary" tamano="sm" onClick={() => onEditar(pelicula.id)}>
            Editar
          </Boton>
          <Boton variante="danger" tamano="sm" onClick={() => onBorrar(pelicula.id)}>
            Borrar
          </Boton>
        </div>
      </td>
    </tr>
  );
}
