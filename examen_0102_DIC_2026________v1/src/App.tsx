import { CentralMando } from "./CentralMando.tsx";

export default function App() {
  return (
    <main className="consola-rocinante">
      <header className="cabecera">
        <h1 className="titulo-principal">Rocinante — Sistemas de la Nave</h1>
        <select className="selector-estado" aria-label="Filtrar por estado (Ej. 5)" defaultValue="TODOS">
          <option value="TODOS">Todos</option>
          <option value="NOMINAL">Nominal</option>
          <option value="AVISO">Aviso</option>
          <option value="CRITICO">Crítico</option>
        </select>
      </header>

      <CentralMando />

      {/* Ejercicio 3: monta aquí <ResumenSecciones sistemas={...} /> */}
      <section className="resumen-secciones">
        <h2 className="titulo-seccion">Resumen por secciones (Ej. 3)</h2>
      </section>

      {/* Ejercicios 4 y 5: sustituye estas tarjetas fijas por un .map() que renderice <TarjetaSistema /> */}
      <section className="lista-sistemas">
        <h2 className="titulo-seccion">Sistemas de la nave (Ej. 4 y 5)</h2>
        <article className="tarjeta-sistema">
          <h2 className="tarjeta-titulo">Motor de fusión</h2>
          <p className="tarjeta-dato">Sección: Motor | Energía: 84%</p>
          <span className="badge badge-nominal">NOMINAL</span>
          <button className="boton-generico" type="button">
            Marcar prioritario
          </button>
        </article>

        <article className="tarjeta-sistema">
          <h2 className="tarjeta-titulo">Recicladores de aire</h2>
          <p className="tarjeta-dato">Sección: Hábitat | Energía: 42%</p>
          <span className="badge badge-aviso">AVISO</span>
          <button className="boton-generico" type="button">
            Marcar prioritario
          </button>
          <button className="boton-generico" type="button">
            Activar respaldo
          </button>
        </article>

        <article className="tarjeta-sistema">
          <h2 className="tarjeta-titulo">Blindaje del casco</h2>
          <p className="tarjeta-dato">Sección: Casco | Energía: 18%</p>
          <span className="badge badge-critico">CRITICO</span>
          <button className="boton-generico" type="button">
            Marcar prioritario
          </button>
          <button className="boton-generico" type="button">
            Activar respaldo
          </button>
        </article>

        <article className="tarjeta-sistema">
          <h2 className="tarjeta-titulo">Generadores de gravedad</h2>
          <p className="tarjeta-dato">Sección: Hábitat | Energía: 65%</p>
          <span className="badge badge-nominal">NOMINAL</span>
          <button className="boton-generico" type="button">
            Marcar prioritario
          </button>
        </article>
      </section>

      {/* Ejercicio 6: muestra AQUÍ, al final de la pantalla, la carga de cálculo con la
          etiqueta "(Ej. 6)" en negrita (<strong>(Ej. 6)</strong>), usando la función dada
          calcularCargaResumen (src/components/ResumenSecciones.tsx) sobre los sistemas que
          gestiona App; evita recalcularla en renders innecesarios */}
    </main>
  );
}
