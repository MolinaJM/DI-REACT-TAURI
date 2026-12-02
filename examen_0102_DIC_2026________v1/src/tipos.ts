export type EstadoSistema = "NOMINAL" | "AVISO" | "CRITICO";

export interface SistemaNave {
  readonly id: string;
  readonly nombre: string;
  readonly seccion: string;
  readonly energia: number;
  readonly estado: EstadoSistema;
  readonly prioritaria: boolean;
  readonly respaldoActivo: boolean;
}

export interface MuestraTelemetria {
  readonly instante: number;
  readonly propelente: number;
  readonly escudos: number;
  readonly alertas: readonly string[];
}


