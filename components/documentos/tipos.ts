export type CampoOCR<T = string> = {
  valor: T | null;
  confianza: number;
  observaciones: string | null;
};

export type TipoDocumento =
  | "tarjeta_circulacion"
  | "factura_vehiculo"
  | "poliza_seguro"
  | "constancia_fiscal"
  | "ine"
  | "documento_desconocido";

export type SexoDocumento = "MASCULINO" | "FEMENINO";

export type DatosINE = {
  nombre: CampoOCR;
  apellidos: CampoOCR;
  curp: CampoOCR;
  fechaNacimiento: CampoOCR;
  sexo: CampoOCR<SexoDocumento>;

  direccion: CampoOCR;
  numeroExterior: CampoOCR;
  numeroInterior: CampoOCR;
  colonia: CampoOCR;
  codigoPostal: CampoOCR;
  municipio: CampoOCR;
  ciudad: CampoOCR;
  estado: CampoOCR;
};

export type DatosTarjetaCirculacion = {
  vin: CampoOCR;
  marca: CampoOCR;
  modelo: CampoOCR;
  placas: CampoOCR;
  motor: CampoOCR;
  procedencia: CampoOCR;
};

export type ResultadoDocumento = {
  tipo: TipoDocumento;

  confianza: number;

  advertencias: string[];

  datosIne: DatosINE | null;

  datosTarjetaCirculacion: DatosTarjetaCirculacion | null;
};

export type RespuestaDocumentoAPI = {
  ok?: boolean;
  nombre?: string;
  tipoMime?: string;
  tamaño?: number;
  mensaje?: string;
  error?: string;
  detalle?: string;

  resultado?: ResultadoDocumento;
};

export type DatosFormularioOCR = {
  nombre?: string;
  apellidos?: string;
  curp?: string;
  fechaNacimiento?: string;
  sexo?: SexoDocumento;

  direccion?: string;
  numeroExterior?: string;
  numeroInterior?: string;
  colonia?: string;
  codigoPostal?: string;
  municipio?: string;
  ciudad?: string;
  estado?: string;

  marca?: string;
  modelo?: string;
  vin?: string;
  motor?: string;
  placas?: string;
  procedencia?: string;
};

export type CampoVistaPrevia = {
  campo: string;
  etiqueta: string;
  valor: string;
  confianza: number;
  observaciones: string | null;
};