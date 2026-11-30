import type { Pelicula } from "../tipos.ts";
import { PeliculaRow } from "./PeliculaRow.tsx";

interface PeliculaTableProps {
  peliculas: Pelicula[];
  onEditar: (pelicula: Pelicula) => void;
  onBorrar: (id: number) => void;
}

// Renderizado de listas con key: PeliculaTable — §13.8 + Tailwind §S10
export function PeliculaTable({ peliculas, onEditar, onBorrar }: PeliculaTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="border-b border-slate-300 bg-slate-200 text-slate-900">
          <tr>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              #
            </th>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              Título
            </th>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              Género
            </th>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              Año
            </th>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              Director
            </th>
            <th scope="col" className="px-4 py-3 text-left font-semibold text-slate-700">
              Puntuación
            </th>
            <th scope="col" className="px-4 py-3 text-right font-semibold text-slate-700">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {peliculas.map((pelicula, indice) => (
            <PeliculaRow
              key={pelicula.id}
              pelicula={pelicula}
              indice={indice}
              onEditar={() => onEditar(pelicula)}
              onBorrar={onBorrar}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
