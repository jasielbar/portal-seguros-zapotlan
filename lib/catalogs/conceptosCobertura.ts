export const CONCEPTOS_COBERTURA = {
  auto_sustituto: {
    nombreGenerico: "Auto sustituto",
    categoria: "Movilidad",
  },

  auto_agencia: {
    nombreGenerico: "Auto agencia",
    categoria: "Reparación",
  },

  robo_parcial: {
    nombreGenerico: "Robo parcial",
    categoria: "Daños y robo",
  },

  rc_eua_canada: {
    nombreGenerico: "RC en EUA y Canadá",
    categoria: "Responsabilidad civil",
  },

  exencion_deducible: {
    nombreGenerico: "Exención de deducible",
    categoria: "Exención de deducibles",
  },

  cade: {
    nombreGenerico:
      "Cancelación de deducible por daños materiales por colisión o vuelco (CADE)",
    categoria: "Exención de deducibles",
  },

  eliminacion_deducible_perdidas_parciales: {
    nombreGenerico:
      "Eliminación de deducible por pérdidas parciales",
    categoria: "Exención de deducibles",
  },

  eliminacion_deducible_perdidas_totales: {
    nombreGenerico:
      "Eliminación de deducible por pérdidas totales",
    categoria: "Exención de deducibles",
  },

  eliminacion_deducible_robo_total: {
    nombreGenerico:
      "Eliminación de deducible por robo total",
    categoria: "Exención de deducibles",
  },

  adaptaciones_conversiones: {
    nombreGenerico: "Adaptaciones y conversiones",
    categoria: "Bienes adicionales",
  },

  equipo_especial: {
    nombreGenerico: "Equipo especial",
    categoria: "Bienes adicionales",
  },

  gastos_transporte_pt: {
    nombreGenerico:
      "Gastos de transporte por pérdida total",
    categoria: "Movilidad",
  },

  gastos_transporte_pp: {
    nombreGenerico:
      "Gastos de transporte por pérdida parcial",
    categoria: "Movilidad",
  },

  danos_neumaticos: {
    nombreGenerico:
      "Daños materiales para neumáticos",
    categoria: "Partes del vehículo",
  },

  danos_neumaticos_rines: {
    nombreGenerico:
      "Daños materiales para neumáticos y rines",
    categoria: "Partes del vehículo",
  },

  llantas_rines: {
    nombreGenerico: "Llantas y rines",
    categoria: "Partes del vehículo",
  },

  llantas: {
    nombreGenerico: "Llantas",
    categoria: "Partes del vehículo",
  },

  perdida_llaves: {
    nombreGenerico: "Pérdida de llaves",
    categoria: "Asistencias",
  },

  responsabilidad_civil_cruzada: {
    nombreGenerico:
      "Responsabilidad civil cruzada",
    categoria: "Responsabilidad civil",
  },

  rc_ocupantes: {
    nombreGenerico:
      "Responsabilidad civil por daños a ocupantes",
    categoria: "Responsabilidad civil",
  },

  rc_familiar: {
    nombreGenerico: "RC familiar",
    categoria: "Responsabilidad civil",
  },

  asistencia_medica: {
    nombreGenerico: "Asistencia médica",
    categoria: "Asistencias",
  },

  reduccion_deducible_robo_asistencia_satelital: {
    nombreGenerico:
      "Reducción de deducible por robo total y servicios de asistencia satelital",
    categoria: "Robo y localización",
  },

  rc_complementaria_personas: {
    nombreGenerico:
      "RC complementaria personas (RC catastrófica)",
    categoria: "Responsabilidad civil",
  },

  rc_fallecimiento: {
    nombreGenerico: "RC por fallecimiento",
    categoria: "Responsabilidad civil",
  },

  rc_ecologica: {
    nombreGenerico:
      "Responsabilidad civil ecológica",
    categoria: "Responsabilidad civil",
  },

  arrastre_remolque: {
    nombreGenerico: "Arrastre de remolque",
    categoria: "Carga y transporte",
  },

  accidentes_conductor: {
    nombreGenerico: "Accidentes al conductor",
    categoria: "Accidentes personales",
  },

  danos_carga: {
    nombreGenerico: "Daños por la carga",
    categoria: "Carga y transporte",
  },

  rc_danos_carga: {
    nombreGenerico:
      "Responsabilidad civil por daños ocasionados por la carga",
    categoria: "Carga y transporte",
  },

  rc_maniobras_descarga: {
    nombreGenerico:
      "Responsabilidad civil por maniobras de carga y descarga",
    categoria: "Carga y transporte",
  },

  asistencia_vial_plus: {
    nombreGenerico: "Asistencia vial plus",
    categoria: "Asistencias",
  },

  extension_coberturas_titular: {
    nombreGenerico:
      "Extensión de coberturas GM, AA, AL y AV al titular",
    categoria: "Extensión de coberturas",
  },
} as const;

export type ConceptoCoberturaId =
  keyof typeof CONCEPTOS_COBERTURA;

export type ConceptoCobertura =
  (typeof CONCEPTOS_COBERTURA)[ConceptoCoberturaId];

export const LISTA_CONCEPTOS_COBERTURA =
  Object.entries(CONCEPTOS_COBERTURA).map(
    ([id, cobertura]) => ({
      id: id as ConceptoCoberturaId,
      ...cobertura,
    }),
  );