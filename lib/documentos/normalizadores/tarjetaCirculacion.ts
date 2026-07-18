import type {
  DatosFormularioOCR,
  DatosTarjetaCirculacion,
} from "@/components/documentos/tipos";

function limpiarTexto(
  valor: string | null | undefined,
): string | undefined {
  if (!valor) {
    return undefined;
  }

  const limpio = valor
    .trim()
    .replace(/\s+/g, " ")
    .toUpperCase();

  return limpio || undefined;
}

function limpiarIdentificador(
  valor: string | null | undefined,
): string | undefined {
  if (!valor) {
    return undefined;
  }

  const limpio = valor
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "")
    .replace(/[-–—]/g, "");

  return limpio || undefined;
}

function normalizarModelo(
  valor: string | null | undefined,
): string | undefined {
  const texto = limpiarTexto(valor);

  if (!texto) {
    return undefined;
  }

  /*
   * Si la IA devolvió algo como:
   * "MODELO 2024" o "AÑO 2024",
   * conservamos únicamente el año.
   */
  const coincidenciaAño = texto.match(
    /\b(19|20)\d{2}\b/,
  );

  if (coincidenciaAño) {
    return coincidenciaAño[0];
  }

  /*
   * No descartamos automáticamente otros valores,
   * porque pueden existir documentos antiguos o
   * formatos administrativos distintos.
   */
  return texto;
}

function normalizarMotor(
  valor: string | null | undefined,
): string | undefined {
  const texto = limpiarTexto(valor);

  if (!texto) {
    return undefined;
  }

  const valoresSinNumero = new Set([
    "S/N",
    "SN",
    "SIN NUMERO",
    "SIN NÚMERO",
    "NO DISPONIBLE",
    "NO APLICA",
  ]);

  if (valoresSinNumero.has(texto)) {
    return texto;
  }

  /*
   * Para un número de motor normal eliminamos espacios
   * y guiones tipográficos, pero preservamos otros
   * caracteres que puedan formar parte del identificador.
   */
  return texto
    .replace(/\s+/g, "")
    .replace(/[-–—]/g, "");
}

export function normalizarTarjetaCirculacion(
  datos: DatosTarjetaCirculacion,
): DatosFormularioOCR {
  const resultado: DatosFormularioOCR = {};

  const vin = limpiarIdentificador(datos.vin);
  const marca = limpiarTexto(datos.marca);
  const modelo = normalizarModelo(datos.modelo);
  const placas = limpiarIdentificador(datos.placas);
  const motor = normalizarMotor(datos.motor);
  const procedencia = limpiarTexto(datos.procedencia);

  if (vin) {
    resultado.vin = vin;
  }

  if (marca) {
    resultado.marca = marca;
  }

  if (modelo) {
    resultado.modelo = modelo;
  }

  if (placas) {
    resultado.placas = placas;
  }

  if (motor) {
    resultado.motor = motor;
  }

  if (procedencia) {
    resultado.procedencia = procedencia;
  }

  return resultado;
}