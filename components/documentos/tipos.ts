export type TipoDocumento =
  | "tarjeta_circulacion"
  | "factura_vehiculo"
  | "poliza_seguro"
  | "constancia_fiscal"
  | "ine"
  | "documento_desconocido";

export type SexoDocumento = "MASCULINO" | "FEMENINO";

export type DatosINE = {
  nombre: string | null;
  apellidos: string | null;
  curp: string | null;
  fechaNacimiento: string | null;
  sexo: SexoDocumento | null;

  direccion: string | null;
  numeroExterior: string | null;
  numeroInterior: string | null;
  colonia: string | null;
  codigoPostal: string | null;
  municipio: string | null;
  ciudad: string | null;
  estado: string | null;
};

export type DatosTarjetaCirculacion = {
  vin: string | null;
  marca: string | null;
  modelo: string | null;
  placas: string | null;
  motor: string | null;
  procedencia: string | null;
};

export type ResultadoDocumento = {
  tipo: TipoDocumento;
  confianza: number;
  advertencias: string[];

  datosIne: DatosINE | null;

  // Se utilizará cuando incorporemos la tarjeta.
  datosTarjetaCirculacion?: DatosTarjetaCirculacion | null;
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
};