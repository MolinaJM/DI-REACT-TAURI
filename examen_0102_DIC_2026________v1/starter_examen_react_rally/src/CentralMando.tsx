import { useTelemetria } from "./useTelemetria.ts";

export function CentralMando() {
  const { combustible, reserva, alertas, setCombustible, setReserva } = useTelemetria(100, 100);

  return (
    <section className="central-mando">
      <h2 className="titulo-seccion">Cuadro de instrumentos (Ej. 1)</h2>
      <p className="mando-dato">Combustible: {combustible}%</p>
      <p className="mando-dato">Reserva: {reserva}%</p>
      <button
        className="boton-generico"
        type="button"
        onClick={() => {
          setReserva(100);
          setCombustible(100);
        }}
      >
        Llenar tanque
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
