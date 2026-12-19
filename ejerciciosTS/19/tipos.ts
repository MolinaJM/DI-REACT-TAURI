//JMM: Bloque 19 (Utility Types) - Interfaces y types de objeto (modularidad)
//JMM: Se cargan desde solucion.ts con `import type`.

export interface Planeta {
  name: string;
  population: number;
  climate: string;
  films?: string[];
}

export interface RespuestaAPI {
  id: number;
  nombre: string | null;
  email: string | null;
  edad: number | null;
}