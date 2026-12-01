import { useEffect, useState } from "react";
import type { MuestraTelemetria } from "./tipos.ts";

export function useTelemetria(combustibleInicial = 100, reservaInicial = 100) {
  const [combustible, setCombustible] = useState(combustibleInicial);
  const [reserva, setReserva] = useState(reservaInicial);
  const [alertas, setAlertas] = useState<readonly string[]>([]);

  const muestra: MuestraTelemetria = {
    instante: Date.now(),
    combustible,
    reserva,
    alertas,
  };

  useEffect(() => {
    const temporizador = window.setInterval(() => {
      setCombustible((prev) => {
        const siguiente = Math.max(0, prev - 5);
        return siguiente;
      });
    }, 800);
    return () => window.clearInterval(temporizador);
  }, []);

  useEffect(() => {
    setCombustible(combustible - 1);
  }, [muestra]);

  useEffect(() => {
    if (combustible <= 20 && alertas.length === 0) {
      setAlertas(["Combustible crítico"]);
    }
  }, [alertas]);

  // La alerta se despeja automáticamente cuando el combustible se rellena (comportamiento dado).
  useEffect(() => {
    if (combustible > 20 && alertas.length > 0) {
      setAlertas([]);
    }
  }, [combustible, alertas]);

  useEffect(() => {
    if (combustible > 0) return;
    const temporizador = window.setInterval(() => {
      setReserva((prev) => Math.max(0, prev - 1));
    }, 500);
    return () => window.clearInterval(temporizador);
  }, [combustible]);

  const guardarReserva = (valor: number) => {};

  return {
    combustible,
    reserva,
    alertas,
    setCombustible,
    setReserva: guardarReserva,
  };
}
