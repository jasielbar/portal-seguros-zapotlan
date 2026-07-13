import {
  esCodigoEntidadCURP,
  obtenerEntidadCURP,
} from "../catalogs/entidades";

export type SexoCURP = "Hombre" | "Mujer";

export type DatosCURP = {
  curp: string;
  fechaNacimiento: string;
  sexo: SexoCURP;
  entidad: string;
  codigoEntidad: string;
  diferenciador: string;
  digitoVerificador: string;
};

export type ResultadoValidacionCURP = {
  valida: boolean;
  errores: string[];
  datos: DatosCURP | null;
};

const FORMATO_CURP =
  /^[A-Z][AEIOU][A-Z]{2}\d{6}[HM][A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[A-Z0-9]\d$/;

function normalizarCURP(curp: string): string {
  return curp
    .toUpperCase()
    .replace(/\s/g, "")
    .replace(/Ñ/g, "")
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 18);
}

function obtenerAnioCompleto(curp: string): number {
  const anioCorto = Number(curp.slice(4, 6));
  const diferenciador = curp.charAt(16);

  return /\d/.test(diferenciador)
    ? 1900 + anioCorto
    : 2000 + anioCorto;
}

function obtenerFechaNacimiento(curp: string): string | null {
  const anio = obtenerAnioCompleto(curp);
  const mes = Number(curp.slice(6, 8));
  const dia = Number(curp.slice(8, 10));

  const fecha = new Date(anio, mes - 1, dia, 12, 0, 0);

  const fechaValida =
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia;

  if (!fechaValida) {
    return null;
  }

  return [
    String(anio).padStart(4, "0"),
    String(mes).padStart(2, "0"),
    String(dia).padStart(2, "0"),
  ].join("-");
}

function obtenerSexo(curp: string): SexoCURP | null {
  const sexo = curp.charAt(10);

  if (sexo === "H") {
    return "Hombre";
  }

  if (sexo === "M") {
    return "Mujer";
  }

  return null;
}

function calcularDigitoVerificador(curp: string): string {
  const diccionario = "0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
  let suma = 0;

  for (let indice = 0; indice < 17; indice += 1) {
    const caracter = curp.charAt(indice);
    const valor = diccionario.indexOf(caracter);

    if (valor === -1) {
      return "";
    }

    suma += valor * (18 - indice);
  }

  return String((10 - (suma % 10)) % 10);
}

export function interpretarCURP(curpOriginal: string): DatosCURP | null {
  const curp = normalizarCURP(curpOriginal);

  if (curp.length !== 18 || !FORMATO_CURP.test(curp)) {
    return null;
  }

  const fechaNacimiento = obtenerFechaNacimiento(curp);
  const sexo = obtenerSexo(curp);
  const codigoEntidad = curp.slice(11, 13);
  const entidad = obtenerEntidadCURP(codigoEntidad);

  if (!fechaNacimiento || !sexo || !entidad) {
    return null;
  }

  return {
    curp,
    fechaNacimiento,
    sexo,
    entidad,
    codigoEntidad,
    diferenciador: curp.charAt(16),
    digitoVerificador: curp.charAt(17),
  };
}

export function validarCURP(
  curpOriginal: string,
): ResultadoValidacionCURP {
  const curp = normalizarCURP(curpOriginal);
  const errores: string[] = [];

  if (curp.length !== 18) {
    errores.push(
      "La CURP debe contener exactamente 18 caracteres.",
    );
  }

  if (curp.length === 18 && !FORMATO_CURP.test(curp)) {
    errores.push(
      "La CURP no cumple con la estructura oficial.",
    );
  }

  if (curp.length === 18) {
    const fechaNacimiento = obtenerFechaNacimiento(curp);

    if (!fechaNacimiento) {
      errores.push(
        "La fecha de nacimiento contenida en la CURP no es válida.",
      );
    }

    const sexo = obtenerSexo(curp);

    if (!sexo) {
      errores.push(
        "El sexo contenido en la CURP debe ser H o M.",
      );
    }

    const codigoEntidad = curp.slice(11, 13);

    if (!esCodigoEntidadCURP(codigoEntidad)) {
      errores.push(
        "El código de entidad federativa de la CURP no es válido.",
      );
    }

    const digitoCalculado = calcularDigitoVerificador(curp);
    const digitoCapturado = curp.charAt(17);

    if (
      digitoCalculado &&
      digitoCalculado !== digitoCapturado
    ) {
      errores.push(
        "El dígito verificador de la CURP no es válido.",
      );
    }
  }

  return {
    valida: errores.length === 0,
    errores,
    datos:
      errores.length === 0
        ? interpretarCURP(curp)
        : null,
  };
}

export function sanitizarCURP(curp: string): string {
  return normalizarCURP(curp);
}