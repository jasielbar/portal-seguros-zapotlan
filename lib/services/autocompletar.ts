import { interpretarCURP } from "../validators/curp";

export type DatosContratante = {
  fechaNacimiento?: string;
  sexo?: "Hombre" | "Mujer";
  estadoNacimiento?: string;
};

export function autocompletarContratanteDesdeCURP(
  curp: string,
): DatosContratante | null {
  const datos = interpretarCURP(curp);

  if (!datos) {
    return null;
  }

  return {
    fechaNacimiento: datos.fechaNacimiento,
    sexo: datos.sexo,
    estadoNacimiento: datos.entidad,
  };
}