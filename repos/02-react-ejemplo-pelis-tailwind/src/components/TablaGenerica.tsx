import type { ReactNode } from "react";

export interface Columna<T> {
  key: keyof T | string;
  titulo: string;
  render?: (item: T) => ReactNode;
}

interface TablaGenericaProps<T> {
  datos: T[];
  columnas: Columna<T>[];
  keyExtractor: (item: T) => string | number;
}

// Tabla genérica: componentes <T> — §16.5 + Tailwind §S10
export function TablaGenerica<T extends Record<string, any>>({
  datos,
  columnas,
  keyExtractor,
}: TablaGenericaProps<T>) {
  if (datos.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-600">No hay datos disponibles</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="border-b border-slate-300 bg-slate-200 text-slate-900">
          <tr>
            {columnas.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className="px-4 py-3 text-left font-semibold text-slate-700"
              >
                {col.titulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {datos.map((item, indice) => (
            <tr
              key={keyExtractor(item)}
              className={`transition-colors ${indice % 2 === 1 ? "bg-blue-50" : "bg-white"} hover:bg-blue-100`}
            >
              {columnas.map((col) => (
                <td key={String(col.key)} className="px-4 py-2.5 text-slate-700">
                  {col.render ? col.render(item) : String(item[col.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
