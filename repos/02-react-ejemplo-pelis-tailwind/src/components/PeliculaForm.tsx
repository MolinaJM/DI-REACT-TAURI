import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Pelicula } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface PeliculaFormProps {
  inicial?: Partial<Pelicula>;
  guardando?: boolean;
  onCancelar: () => void;
  onGuardar: (datos: Omit<Pelicula, "id">) => void;
}

// El estado del formulario es un objeto: los campos numéricos se guardan como
// string (para poder escribir en el input) y se convierten al enviar.
type PeliculaFormValores = {
  titulo: string;
  genero: string;
  anio: string;
  director: string;
  puntuacion: string;
};

// Clases comunes de los campos — S10: consistencia visual y foco visible
const CAMPO =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus-visible:border-blue-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600";

const GENEROS = ["Acción", "Comedia", "Drama", "Terror", "Ciencia-ficción", "Romántica"];

// Validación (§15.6): como mucho un mensaje de error por campo.
type ErroresForm = Partial<Record<keyof PeliculaFormValores, string>>;

// PeliculaForm controlado con validación — §15.6, §16.1.2 + Tailwind §S10
export function PeliculaForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: PeliculaFormProps) {
  const [valores, setValores] = useState<PeliculaFormValores>(() => ({
    titulo: inicial.titulo ?? "",
    // El género guardado se normaliza (sin distinguir mayúsculas) a una opción del select
    genero: GENEROS.find((g) => g.toLowerCase() === (inicial.genero ?? "").toLowerCase()) ?? (inicial.genero ?? ""),
    anio: String(inicial.anio ?? ""),
    director: inicial.director ?? "",
    puntuacion: String(inicial.puntuacion ?? "0"),
  }));
  const [errores, setErrores] = useState<ErroresForm>({});

  // Un solo handler para todos los campos: el `name` del control identifica el campo
  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores(v => ({ ...v, [name]: value }));
  }

  function validar(v: PeliculaFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.titulo.trim()) nuevosErrores.titulo = "El título es obligatorio";
    if (!v.genero.trim()) nuevosErrores.genero = "No has seleccionado género";
    const anio = Number(v.anio);
    if (!v.anio.trim() || Number.isNaN(anio) || anio < 1888) nuevosErrores.anio = "Año no válido (número>1888)";
    if (!v.director.trim()) nuevosErrores.director = "El director es obligatorio";
    const puntuacion = Number(v.puntuacion);
    if (!v.puntuacion.trim() || puntuacion < 0 || puntuacion > 10) nuevosErrores.puntuacion = "Entre 0 y 10";
    return nuevosErrores;
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return; // submit bloqueado hasta validar

    onGuardar({
      titulo: valores.titulo.trim(),
      genero: valores.genero.trim(),
      anio: Number.parseInt(valores.anio, 10),
      director: valores.director.trim(),
      puntuacion: Number.parseFloat(valores.puntuacion),
    });

    // Reiniciar el formulario en modo crear
    setValores({ titulo: "", genero: "", anio: "", director: "", puntuacion: "" });
    setErrores({});
  }

  return (
    <form onSubmit={enviar} className="grid grid-cols-1 gap-4 sm:grid-cols-2" noValidate>
      <div className="flex flex-col gap-1">
        <label htmlFor="titulo" className="text-sm font-medium text-slate-700">
          Título
        </label>
        <input id="titulo" name="titulo" value={valores.titulo} onChange={handleChange} className={CAMPO} />
        {errores.titulo && (
          <p className="text-xs text-red-600" role="alert">
            {errores.titulo}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="genero" className="text-sm font-medium text-slate-700">
          Género
        </label>
        <select id="genero" name="genero" value={valores.genero} onChange={handleChange} className={CAMPO}>
          <option value="">Selecciona un género…</option>
          {GENEROS.map((g) => (
            <option key={g} value={g}>
              {g.toUpperCase()}
            </option>
          ))}
        </select>
        {errores.genero && (
          <p className="text-xs text-red-600" role="alert">
            {errores.genero}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="anio" className="text-sm font-medium text-slate-700">
          Año
        </label>
        <input id="anio" name="anio" type="number" value={valores.anio} onChange={handleChange} className={CAMPO} />
        {errores.anio && (
          <p className="text-xs text-red-600" role="alert">
            {errores.anio}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="director" className="text-sm font-medium text-slate-700">
          Director
        </label>
        <input id="director" name="director" value={valores.director} onChange={handleChange} className={CAMPO} />
        {errores.director && (
          <p className="text-xs text-red-600" role="alert">
            {errores.director}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1 sm:col-span-2">
        <label htmlFor="puntuacion" className="text-sm font-medium text-slate-700">
          Puntuación
        </label>
        <input
          id="puntuacion"
          name="puntuacion"
          type="number"
          step="0.1"
          value={valores.puntuacion}
          onChange={handleChange}
          aria-describedby="ayuda-puntuacion"
          className={CAMPO}
        />
        {errores.puntuacion ? (
          <p className="text-xs text-red-600" role="alert">
            {errores.puntuacion}
          </p>
        ) : (
          <p id="ayuda-puntuacion" className="text-xs text-slate-600">
            Tienes que meter un número de 0 a 10.
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2 sm:col-span-2">
        <Boton type="button" variante="secondary" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
        <Boton type="submit" variante="exito" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
      </div>
    </form>
  );
}
