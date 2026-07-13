import type { ChangeEvent } from "react";
import type { UseFormSetValue } from "react-hook-form";

import { autocompletarContratanteDesdeCURP } from "../services/autocompletar";
import { sanitizarCURP, validarCURP } from "../validators/curp";

type CamposContratante = {
  curp: string;
  fechaNacimiento: string;
  sexo: string;
};

type Props = {
  setValue: UseFormSetValue<any>;
};

export function useAutocompletarContratante({ setValue }: Props) {
  const validarCampoCURP = (value: string): true | string => {
    const resultado = validarCURP(value);

    return resultado.valida
      ? true
      : resultado.errores[0] || "La CURP no es válida.";
  };

  const manejarCambioCURP = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const curp = sanitizarCURP(event.target.value);

    event.target.value = curp;

    if (curp.length !== 18) {
      return;
    }

    const datos = autocompletarContratanteDesdeCURP(curp);

    if (!datos) {
      return;
    }

    if (datos.fechaNacimiento) {
      setValue("fechaNacimiento", datos.fechaNacimiento, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }

    if (datos.sexo) {
      setValue("sexo", datos.sexo, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  };

  return {
    validarCampoCURP,
    manejarCambioCURP,
  };
}