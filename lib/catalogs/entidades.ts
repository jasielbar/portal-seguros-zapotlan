export const ENTIDADES_CURP = {
  AS: "Aguascalientes",
  BC: "Baja California",
  BS: "Baja California Sur",
  CC: "Campeche",
  CL: "Coahuila",
  CM: "Colima",
  CS: "Chiapas",
  CH: "Chihuahua",
  DF: "Ciudad de México",
  DG: "Durango",
  GT: "Guanajuato",
  GR: "Guerrero",
  HG: "Hidalgo",
  JC: "Jalisco",
  MC: "Estado de México",
  MN: "Michoacán",
  MS: "Morelos",
  NT: "Nayarit",
  NL: "Nuevo León",
  OC: "Oaxaca",
  PL: "Puebla",
  QT: "Querétaro",
  QR: "Quintana Roo",
  SP: "San Luis Potosí",
  SL: "Sinaloa",
  SR: "Sonora",
  TC: "Tabasco",
  TS: "Tamaulipas",
  TL: "Tlaxcala",
  VZ: "Veracruz",
  YN: "Yucatán",
  ZS: "Zacatecas",
  NE: "Nacido en el extranjero",
} as const;

export type CodigoEntidadCURP = keyof typeof ENTIDADES_CURP;

export function esCodigoEntidadCURP(
  codigo: string,
): codigo is CodigoEntidadCURP {
  return codigo in ENTIDADES_CURP;
}

export function obtenerEntidadCURP(
  codigo: string,
): string | null {
  const codigoNormalizado = codigo.toUpperCase().trim();

  if (!esCodigoEntidadCURP(codigoNormalizado)) {
    return null;
  }

  return ENTIDADES_CURP[codigoNormalizado];
}