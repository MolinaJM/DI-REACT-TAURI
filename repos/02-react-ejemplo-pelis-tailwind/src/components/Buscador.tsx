import { useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
  onBuscar: (texto: string) => void;
}

// Buscador con input controlado — §16.1.1 + Tailwind §S10
export function Buscador({ onBuscar }: BuscadorProps) {
  const [texto, setTexto] = useState("");

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {
    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);
  }

  return (
    <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
      <span>Buscar</span>
      <input
        type="search"
        value={texto}
        onChange={alEscribir}
        placeholder="Título o género…"
        className="w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600"
      />
    </label>
  );
}
