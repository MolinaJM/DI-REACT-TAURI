import { useEffect, useState } from "react";
import type { MuestraTelemetria } from "./tipos.ts";

export function useTelemetria(propelenteInicial = 100, escudosIniciales = 100) {
  const [propelente, setPropelente] = useState(propelenteInicial);
  const [escudos, setEscudos] = useState(escudosIniciales);
  const [alertas, setAlertas] = useState<readonly string[]>([]);

  const muestra: MuestraTelemetria = {
    instante: Date.now(),
    propelente,
    escudos,
    alertas,
  };

  useEffect(() => {
    const temporizador = window.setInterval(() => {
      setPropelente((prev) => {
        const siguiente = Math.max(0, prev - 5);
        return siguiente;
      });
    }, 800);
    return () => window.clearInterval(temporizador);
  }, []);

  useEffect(() => {
    setPropelente(propelente - 1);
  }, [muestra]);

  useEffect(() => {
    if (propelente <= 20 && alertas.length === 0) {
      setAlertas(["Propelente crítico"]);
    }
  }, [alertas]);

  useEffect(() => {
    if (propelente > 0) return;
    const temporizador = window.setInterval(() => {
      setEscudos((prev) => Math.max(0, prev - 1));
    }, 500);
    return () => window.clearInterval(temporizador);
  }, [propelente]);

  const guardarEscudos = (_valor: number) => {};

  return {
    propelente,
    escudos,
    alertas,
    setEscudos: guardarEscudos,
  };
}
