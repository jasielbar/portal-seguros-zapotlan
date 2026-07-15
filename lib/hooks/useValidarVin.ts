import type { ChangeEvent } from "react";

import { sanitizarVIN, validarVIN } from "../validators/vin";

export function useValidarVin() {
  const validarCampoVIN = (value: string): true | string => {
    const resultado = validarVIN(value);

    return resultado.valido
      ? true
      : resultado.errores[0] || "El VIN no es válido.";
  };

  const manejarCambioVIN = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    event.target.value = sanitizarVIN(event.target.value);
  };

  return {
    validarCampoVIN,
    manejarCambioVIN,
  };
}