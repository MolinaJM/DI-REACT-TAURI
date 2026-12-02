import { useTelemetria } from "./useTelemetria.ts";

export function CentralMando() {
  const { propelente, escudos, alertas, setEscudos } = useTelemetria(100, 100);

  return (
    <section className="central-mando">
      <h2 className="titulo-seccion">Central de Mando (Ej. 1)</h2>
      <p className="mando-dato">Propelente: {propelente}%</p>
      <p className="mando-dato">Escudos: {escudos}%</p>
      <button className="boton-generico" type="button" onClick={() => setEscudos(100)}>
        Recargar escudos
      </button>
      <ul className="lista-alertas">
        {alertas.map((aviso) => (
          <li key={aviso} className="lista-alertas-item">
            {aviso}
          </li>
        ))}
      </ul>
    </section>
  );
}
