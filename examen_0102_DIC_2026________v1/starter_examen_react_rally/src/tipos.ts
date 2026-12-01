export type EstadoSistema = "NOMINAL" | "AVISO" | "CRITICO";

export interface SistemaCoche {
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
  readonly combustible: number;
  readonly reserva: number;
  readonly alertas: readonly string[];
}
