import { useEffect, useMemo, useRef, useState } from "react";
import { Buscador } from "./components/Buscador.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx";
import { PeliculaCard } from "./components/PeliculaCard.tsx";
import { PeliculaForm } from "./components/PeliculaForm.tsx";
import { PeliculaTable } from "./components/PeliculaTable.tsx";
import { Spinner } from "./components/Spinner.tsx";
import { TablaGenerica } from "./components/TablaGenerica.tsx";
import type { Columna } from "./components/TablaGenerica.tsx";
import { api } from "./api.ts";
import type { Pelicula, NuevaPelicula } from "./tipos.ts";

interface ResumenGenero {
  genero: string;
  total: number;
  media: number;
}

const COLUMNAS_RESUMEN: Columna<ResumenGenero>[] = [
  { key: "genero", titulo: "Género", render: (fila) => fila.genero.toUpperCase() },
  { key: "total", titulo: "Películas" },
  { key: "media", titulo: "Puntuación media", render: (fila) => fila.media.toFixed(1) },
];

// AppCine estilizada con Tailwind — §S10 (parte de la app del apunte 16)
function App() {
  const [peliculas, setPeliculas] = useState<Pelicula[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recargar, setRecargar] = useState(0);

  const [busqueda, setBusqueda] = useState("");
  const [busquedaDebounced, setBusquedaDebounced] = useState<string>(
    () => localStorage.getItem("busquedaPeliculas") ?? ""
  );
  const timerRef = useRef<number | null>(null);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Pelicula | null>(null); // null = crear

  // Vista del listado: "tabla" (por defecto) o "tarjetas" — §16.6
  const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");

  // Carga inicial (y recarga manual) — §15.2.1
  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const datos = await api.listar(controller.signal);
        setPeliculas(datos);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setCargando(false);
      }
    }

    void cargar();
    return () => controller.abort();
  }, [recargar]);

  // §15.7 Debounce de la búsqueda con useRef + setTimeout
  useEffect(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBusquedaDebounced(busqueda), 300);
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [busqueda]);

  // Persistencia de la búsqueda — §15.8
  useEffect(() => {
    localStorage.setItem("busquedaPeliculas", busquedaDebounced);
  }, [busquedaDebounced]);

  // Estado derivado: filtro por título o género (Buscador avisa con onBuscar)
  const visibles = useMemo(
    () =>
      peliculas.filter((p) => {
        const texto = busquedaDebounced.toLowerCase();
        return p.titulo.toLowerCase().includes(texto) || p.genero.toLowerCase().includes(texto);
      }),
    [peliculas, busquedaDebounced]
  );

  // Datos para la TablaGenerica: otro tipo T distinto de Pelicula
  const resumen = useMemo<ResumenGenero[]>(() => {
    const porGenero = new Map<string, number[]>();
    for (const p of peliculas) {
      const notas = porGenero.get(p.genero) ?? [];
      notas.push(p.puntuacion);
      porGenero.set(p.genero, notas);
    }
    return [...porGenero.entries()].map(([genero, notas]) => ({
      genero,
      total: notas.length,
      media: notas.reduce((a, b) => a + b, 0) / notas.length,
    }));
  }, [peliculas]);

  const abrirCrear = () => {
    setEnEdicion(null);
    setModalAbierto(true);
  };

  const abrirEditar = (pelicula: Pelicula) => {
    setEnEdicion(pelicula);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setEnEdicion(null);
  };

  const guardar = async (datos: NuevaPelicula) => {
    setGuardando(true);
    setError(null);
    try {
      if (enEdicion) {
        await api.actualizar(enEdicion.id, datos);
      } else {
        await api.crear(datos);
      }
      cerrarModal();
      setRecargar((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setGuardando(false);
    }
  };

  const borrar = async (id: number) => {
    setError(null);
    try {
      await api.eliminar(id);
      setRecargar((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-4">
          <h1 className="text-2xl font-bold tracking-tight">AppCine</h1>
          <p className="text-sm text-slate-600">
            CRUD de películas · Tailwind CSS y usabilidad (S10)
          </p>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6">
        <section aria-label="Acciones" className="flex flex-wrap items-center gap-3">
          <Buscador onBuscar={setBusqueda} />
          <Boton variante="primary" onClick={abrirCrear}>
            Nueva película
          </Boton>
          <Boton
            variante="secondary"
            onClick={() => setRecargar((n) => n + 1)}
            disabled={cargando}
          >
            Recargar
          </Boton>
          <Boton variante={vista === "tabla" ? "primary" : "ghost"} onClick={() => setVista("tabla")}>
            Tabla
          </Boton>
          <Boton
            variante={vista === "tarjetas" ? "primary" : "ghost"}
            onClick={() => setVista("tarjetas")}
          >
            Tarjetas
          </Boton>
        </section>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-800"
          >
            Error: {error}
          </p>
        )}

        <section aria-label="Listado de películas">
          {cargando ? (
            <Spinner />
          ) : visibles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-600">
              No hay películas que coincidan con «{busqueda}».
            </p>
          ) : vista === "tabla" ? (
            <PeliculaTable peliculas={visibles} onEditar={abrirEditar} onBorrar={borrar} />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibles.map((pelicula) => (
                <PeliculaCard
                  key={pelicula.id}
                  pelicula={pelicula}
                  onEditar={abrirEditar}
                  onBorrar={borrar}
                />
              ))}
            </div>
          )}
        </section>

        <section aria-labelledby="titulo-resumen" className="flex flex-col gap-3">
          <h2 id="titulo-resumen" className="text-lg font-semibold text-slate-900">
            Resumen por género
          </h2>
          <TablaGenerica
            datos={resumen}
            columnas={COLUMNAS_RESUMEN}
            keyExtractor={(fila) => fila.genero}
          />
        </section>
      </main>

      <Modal
        abierto={modalAbierto}
        titulo={enEdicion ? "Editar película" : "Nueva película"}
        onCerrar={cerrarModal}
      >
        <PeliculaForm
         // key={enEdicion?.id ?? "nueva"}. Es la versión anterior era vital, 
         // ahora no porque al estar en otro componente sea actualiza de distinta forma
          inicial={enEdicion ?? undefined}
          guardando={guardando}
          onGuardar={guardar}
          onCancelar={cerrarModal}
        />
      </Modal>
    </div>
  );
}

export default App;
