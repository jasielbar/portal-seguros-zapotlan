export const PAQUETES_ASEGURADORAS = {
  Quálitas: [
    { id: "amplia", nombre: "Amplia" },
    { id: "limitada", nombre: "Limitada" },
    { id: "basica", nombre: "Básica" },
    { id: "rc_obligatoria", nombre: "RC Obligatoria" },
  ],

  HDI: [
    { id: "amplia", nombre: "HDI en mi Auto" },
    { id: "limitada", nombre: "HDI Limitada" },
    { id: "basica", nombre: "HDI Básica" },
    { id: "rc_obligatoria", nombre: "HDI RC" },
  ],

  GNP: [
    { id: "amplia", nombre: "Amplia" },
    { id: "limitada", nombre: "Limitada" },
    { id: "basica", nombre: "Básica" },
    { id: "rc_obligatoria", nombre: "Responsabilidad Civil" },
  ],
} as const;

export type Aseguradora =
  keyof typeof PAQUETES_ASEGURADORAS;