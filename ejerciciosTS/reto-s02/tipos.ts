//JMM: Reto Final S2 - Interfaces y types de objeto (modularidad: fichero aparte)
//JMM: Se cargan desde solucion.ts con `import type`.

export interface ConfigRaw {
  url: string;
  timeout: string; //JMM:// viene como string de JSON/URL params
}

export interface Config {
  url: string;
  timeout: number;
}

export type Action =
  | { tipo: "llenar"; campo: string; valor: string | number }
  | { tipo: "validar" }
  | { tipo: "enviar" }
  | { tipo: "reset" };