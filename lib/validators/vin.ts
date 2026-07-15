export type ResultadoValidacionVIN = {
  valido: boolean;
  errores: string[];
  vin: string;
};

const FORMATO_VIN = /^[A-HJ-NPR-Z0-9]{17}$/;

export function sanitizarVIN(valor: string): string {
  return valor
    .toUpperCase()
    .replace(/\s/g, "")
    .replace(/[IOQÑ]/g, "")
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 17);
}

export function validarVIN(valor: string): ResultadoValidacionVIN {
  const vin = sanitizarVIN(valor);
  const errores: string[] = [];

  if (vin.length !== 17) {
    errores.push("El VIN debe contener exactamente 17 caracteres.");
  }

  if (vin.length === 17 && !FORMATO_VIN.test(vin)) {
    errores.push(
      "El VIN solo admite letras y números y no puede contener I, O, Q ni Ñ.",
    );
  }

  return {
    valido: errores.length === 0,
    errores,
    vin,
  };
}