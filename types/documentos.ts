export type TipoDocumento =
  | "tarjeta_circulacion"
  | "factura_vehiculo"
  | "poliza_seguro"
  | "constancia_fiscal"
  | "ine"
  | "documento_desconocido";

export interface ResultadoDocumento {
  tipo: TipoDocumento;
  confianza: number;
  datos: Record<string, unknown>;
  advertencias: string[];
}