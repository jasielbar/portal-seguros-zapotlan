import type { ConceptoCoberturaId } from "./conceptosCobertura";

export type CoberturaAseguradora = {
  nombreComercial: string;
  descripcionCliente: string;
  descripcionTecnica: string;
  ejemplo: string;
};

export const COBERTURAS_POR_ASEGURADORA = {
  Quálitas: {
    auto_sustituto: {
      nombreComercial: "Auto Sustituto",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    auto_agencia: {
      nombreComercial: "Auto Agencia",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    robo_parcial: {
      nombreComercial: "Robo Parcial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    gastos_transporte_pt: {
      nombreComercial: "Gastos de Transporte por Pérdida Total",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    gastos_transporte_pp: {
      nombreComercial: "Gastos de Transporte por Pérdida Parcial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    reduccion_deducible_robo_asistencia_satelital: {
      nombreComercial:
        "Reducción de Deducible por Robo Total y Servicios de Asistencia Satelital",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_pp: {
      nombreComercial: "Exención de Deducible por Pérdida Parcial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_pt_dm: {
      nombreComercial:
        "Exención de Deducible por Pérdida Total de Daños Materiales",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_rt: {
      nombreComercial: "Exención de Deducible por Robo Total",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    cade: {
      nombreComercial:
        "Cancelación de Deducible de Daños Materiales por Colisión o Vuelco (CADE)",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    danos_neumaticos: {
      nombreComercial: "Daños Materiales para Neumáticos",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    danos_neumaticos_rines: {
      nombreComercial: "Daños Materiales para Neumáticos y Rines",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_complementaria_personas: {
      nombreComercial: "Responsabilidad Civil Complementaria Personas",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    responsabilidad_civil_cruzada: {
      nombreComercial: "Responsabilidad Cruzada",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_ocupantes: {
      nombreComercial: "Responsabilidad Civil por Daños a Ocupantes",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_danos_carga: {
      nombreComercial:
        "Responsabilidad Civil por Daños Ocasionados por la Carga",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_ecologica: {
      nombreComercial: "Responsabilidad Civil Ecológica",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    equipo_especial: {
      nombreComercial: "Equipo Especial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    adaptaciones_conversiones: {
      nombreComercial: "Adaptaciones y Conversiones",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    extension_coberturas_titular: {
      nombreComercial: "Extensión de Cobertura",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    arrastre_remolque: {
      nombreComercial: "Arrastre de Remolque",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_maniobras_descarga: {
      nombreComercial: "Maniobras de Carga y Descarga",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },
  },

  HDI: {
    auto_sustituto: {
      nombreComercial: "Auto Siempre",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    auto_agencia: {
      nombreComercial: "Reparación en Agencia",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    robo_parcial: {
      nombreComercial: "Robo de Autopartes",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_eua_canada: {
      nombreComercial: "Responsabilidad Civil USA y Canadá",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    gastos_transporte_pt: {
      nombreComercial: "Ayuda para Gastos de Transporte",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    gastos_transporte_pp: {
      nombreComercial:
        "Ayuda para Gastos de Transporte por Pérdida Parcial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    perdida_llaves: {
      nombreComercial: "Robo o Extravío de Llaves",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    llantas_rines: {
      nombreComercial: "Seguro de Llantas y Rines",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    asistencia_vial_plus: {
      nombreComercial: "Asistencia en Viajes",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    reduccion_deducible_robo_asistencia_satelital: {
      nombreComercial: "Beneficios y Servicios Satelitales",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    asistencia_funeraria: {
      nombreComercial: "Asistencia Funeraria",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_pp: {
      nombreComercial: "Exención de Deducible por Pérdida Parcial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_pt_dm: {
      nombreComercial:
        "Exención de Deducible por Pérdida Total de Daños Materiales",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    exencion_deducible_rt: {
      nombreComercial: "Exención de Deducible por Robo Total",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    equipo_especial: {
      nombreComercial: "Equipo Especial",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    adaptaciones_conversiones: {
      nombreComercial: "Adaptaciones y Conversiones",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_ocupantes: {
      nombreComercial: "Responsabilidad Civil Ocupantes",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_complementaria_personas: {
      nombreComercial: "Responsabilidad Civil Catastrófica",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },

    rc_fallecimiento: {
      nombreComercial: "Responsabilidad Civil por Fallecimiento",
      descripcionCliente: "",
      descripcionTecnica: "",
      ejemplo: "",
    },
  },

  GNP: {},
} as const satisfies Record<
  string,
  Partial<Record<ConceptoCoberturaId, CoberturaAseguradora>>
>;

export type AseguradoraCoberturas =
  keyof typeof COBERTURAS_POR_ASEGURADORA;

export type CoberturasPorAseguradora =
  typeof COBERTURAS_POR_ASEGURADORA;