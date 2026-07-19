import type {
  CampoOCR,
  DatosFormularioOCR,
  DatosTarjetaCirculacion,
} from "@/components/documentos/tipos";

function obtenerValor(
  campo: CampoOCR<string>,
): string {
  return campo.valor?.trim() ?? "";
}

function limpiarTexto(
  campo: CampoOCR<string>,
): string {
  return obtenerValor(campo)
    .replace(/\s+/g, " ")
    .trim();
}

function normalizarMayusculas(
  campo: CampoOCR<string>,
): string {
  return limpiarTexto(campo).toUpperCase();
}

function limpiarIdentificador(
  campo: CampoOCR<string>,
): string {
  return obtenerValor(campo)
    .replace(/[\s-]+/g, "")
    .toUpperCase();
}

function normalizarVIN(
  campo: CampoOCR<string>,
): string {
  return limpiarIdentificador(campo);
}

function normalizarPlacas(
  campo: CampoOCR<string>,
): string {
  return obtenerValor(campo)
    .replace(/\s+/g, "")
    .toUpperCase();
}

function normalizarModelo(
  campo: CampoOCR<string>,
): string {
  const valor = obtenerValor(campo);

  const coincidenciaAnio = valor.match(
    /\b(19|20)\d{2}\b/,
  );

  if (coincidenciaAnio) {
    return coincidenciaAnio[0];
  }

  return valor
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
}

function normalizarMotor(
  campo: CampoOCR<string>,
): string {
  const valor = limpiarTexto(campo);

  if (!valor) {
    return "";
  }

  const valorMayusculas =
    valor.toUpperCase();

  if (
    valorMayusculas === "SIN NUMERO" ||
    valorMayusculas === "SIN NÚMERO"
  ) {
    return "SIN NÚMERO";
  }

  if (
    valorMayusculas === "S/N" ||
    valorMayusculas === "SN"
  ) {
    return "S/N";
  }

  return valorMayusculas;
}

function agregarSiExiste<
  K extends Exclude<keyof DatosFormularioOCR, "sexo">
>(
  resultado: DatosFormularioOCR,
  campo: K,
  valor: string,
) {
  if (!valor) {
    return;
  }

  resultado[campo] = valor as DatosFormularioOCR[K];
}

export function normalizarTarjetaCirculacion(
  datos: DatosTarjetaCirculacion,
): DatosFormularioOCR {
  const resultado: DatosFormularioOCR = {};

  const vin = normalizarVIN(datos.vin);
  const marca = normalizarMayusculas(
    datos.marca,
  );
  const modelo = normalizarModelo(
    datos.modelo,
  );
  const placas = normalizarPlacas(
    datos.placas,
  );
  const motor = normalizarMotor(
    datos.motor,
  );
  const procedencia =
    normalizarMayusculas(
      datos.procedencia,
    );

  agregarSiExiste(
    resultado,
    "vin",
    vin,
  );

  agregarSiExiste(
    resultado,
    "marca",
    marca,
  );

  agregarSiExiste(
    resultado,
    "modelo",
    modelo,
  );

  agregarSiExiste(
    resultado,
    "placas",
    placas,
  );

  agregarSiExiste(
    resultado,
    "motor",
    motor,
  );

  agregarSiExiste(
    resultado,
    "procedencia",
    procedencia,
  );

  return resultado;
}