"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import DatosGenerales from "./DatosGenerales";
import Vehiculo from "./Vehiculo";
import PaquetesCoberturas from "./PaquetesCoberturas";
import CoberturasAdicionales from "./CoberturasAdicionales";
import Contratante from "./Contratante";
import Domicilio from "./Domicilio";
import Contacto from "./Contacto";

import AsistenteDocumental from "@/components/documentos/AsistenteDocumental";

import type { DatosFormularioOCR } from "@/components/documentos/tipos";

export type FormData = {
  nombreAgente: string;
  claveAgente: string;
  oficinaServicio: string;
  polizaRenovar: string;

  noCotizacion: string;
  fechaEmision: string;
  formaPago: string;
  inicioVigencia: string;
  fechaExpiracion: string;

  llaveVehiculo: string;
  tipoVehiculo: string;
  origenVehiculo: string;
  servicioVehiculo: string;
  servicioOtro: string;
  usoVehiculo: string;
  usoOtro: string;
  esSalvamento: boolean;
  esLegalizado: boolean;
  esFronterizo: boolean;
  numeroOcupantes: string;

  marca: string;
  modelo: string;
  submarca: string;
  versionTransmision: string;
  color: string;
  vin: string;
  motor: string;
  placas: string;

  aseguradora: string;
  paqueteCobertura: string;
  coberturasAdicionales: string[];

  tipoPersona: string;
  rfc: string;
  razonSocial: string;
  fechaConstitucion: string;
  representanteLegal: string;
  apellidos: string;
  nombre: string;
  fechaNacimiento: string;
  ocupacion: string;
  sexo: string;
  estadoCivil: string;
  curp: string;
  actividadPolitica: string;

  codigoPostal: string;
  colonia: string;
  direccion: string;
  numeroExterior: string;
  numeroInterior: string;
  pais: string;
  estado: string;
  municipio: string;
  ciudad: string;
  paisNacimiento: string;
  nacionalidad: string;

  celular: string;
  correo: string;
  observaciones: string;
  tamanoPapel: "Letter" | "Legal";
};

const defaultValues: FormData = {
  nombreAgente: "JAIME JASIEL BAROCIO GOMEZ",
  claveAgente: "",
  oficinaServicio: "",
  polizaRenovar: "N/A",

  noCotizacion: "",
  fechaEmision: "",
  formaPago: "",
  inicioVigencia: "",
  fechaExpiracion: "",

  llaveVehiculo: "",
  tipoVehiculo: "",
  origenVehiculo: "",
  servicioVehiculo: "",
  servicioOtro: "",
  usoVehiculo: "",
  usoOtro: "",
  esSalvamento: false,
  esLegalizado: false,
  esFronterizo: false,
  numeroOcupantes: "",

  marca: "",
  modelo: "",
  submarca: "",
  versionTransmision: "",
  color: "",
  vin: "",
  motor: "",
  placas: "",

  aseguradora: "",
  paqueteCobertura: "",
  coberturasAdicionales: [],

  tipoPersona: "Física",
  rfc: "",
  razonSocial: "",
  fechaConstitucion: "",
  representanteLegal: "",
  apellidos: "",
  nombre: "",
  fechaNacimiento: "",
  ocupacion: "",
  sexo: "",
  estadoCivil: "",
  curp: "",
  actividadPolitica: "No",

  codigoPostal: "",
  colonia: "",
  direccion: "",
  numeroExterior: "",
  numeroInterior: "",
  pais: "MÉXICO",
  estado: "",
  municipio: "",
  ciudad: "",
  paisNacimiento: "MÉXICO",
  nacionalidad: "MEXICANA",

  celular: "",
  correo: "",
  observaciones: "",
  tamanoPapel: "Letter",
};

function fechaInput(fecha: Date): string {
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, "0");
  const day = String(fecha.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function calcularFechaExpiracion(
  inicioVigencia: string,
): string {
  const [year, month, day] = inicioVigencia
    .split("-")
    .map(Number);

  const yearExpiracion = year + 1;

  const ultimoDiaDelMes = new Date(
    yearExpiracion,
    month,
    0,
  ).getDate();

  const diaExpiracion = Math.min(day, ultimoDiaDelMes);

  const fechaExpiracion = new Date(
    yearExpiracion,
    month - 1,
    diaExpiracion,
    12,
    0,
    0,
  );

  return fechaInput(fechaExpiracion);
}

export default function FormularioEmision() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues,
    shouldUnregister: true,
  });

  const inicioVigencia = watch("inicioVigencia");
  const codigoPostalObtenido = watch("codigoPostal");

  const limites = useMemo(() => {
    const hoy = new Date();
    const ayer = new Date(hoy);

    ayer.setDate(hoy.getDate() - 1);

    return {
      hoy: fechaInput(hoy),
      minimoInicioVigencia: fechaInput(ayer),
    };
  }, []);

  useEffect(() => {
    setValue("fechaEmision", limites.hoy);
  }, [limites.hoy, setValue]);

  useEffect(() => {
    if (!inicioVigencia) {
      setValue("fechaExpiracion", "");
      return;
    }

    setValue(
      "fechaExpiracion",
      calcularFechaExpiracion(inicioVigencia),
    );
  }, [inicioVigencia, setValue]);

  const mayusculas = (
    name: keyof FormData,
    reglasAdicionales: any = {},
  ) =>
    register(name, {
      required: true,
      setValueAs: (value) =>
        typeof value === "string"
          ? value.toUpperCase()
          : value,
      ...reglasAdicionales,
    });

  const opcional = (name: keyof FormData) =>
    register(name, {
      required: false,
      setValueAs: (value) =>
        typeof value === "string"
          ? value.toUpperCase()
          : value,
    });

  function aplicarDatosOCR(datos: DatosFormularioOCR) {
    const opciones = {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    };

    if (datos.nombre) {
      setValue("nombre", datos.nombre.toUpperCase(), opciones);
    }

    if (datos.apellidos) {
      setValue(
        "apellidos",
        datos.apellidos.toUpperCase(),
        opciones,
      );
    }

    if (datos.curp) {
      setValue("curp", datos.curp.toUpperCase(), opciones);
    }

    if (datos.fechaNacimiento) {
      setValue(
        "fechaNacimiento",
        datos.fechaNacimiento,
        opciones,
      );
    }

   if (datos.sexo) {
  setValue(
    "sexo",
    datos.sexo === "MASCULINO"
      ? "Hombre"
      : "Mujer",
    opciones,
  );
}

    if (datos.codigoPostal) {
      setValue(
        "codigoPostal",
        datos.codigoPostal,
        opciones,
      );
    }

    if (datos.colonia) {
      setValue(
        "colonia",
        datos.colonia.toUpperCase(),
        opciones,
      );
    }

    if (datos.direccion) {
      setValue(
        "direccion",
        datos.direccion.toUpperCase(),
        opciones,
      );
    }

    if (datos.numeroExterior) {
      setValue(
        "numeroExterior",
        datos.numeroExterior.toUpperCase(),
        opciones,
      );
    }

    if (datos.numeroInterior) {
      setValue(
        "numeroInterior",
        datos.numeroInterior.toUpperCase(),
        opciones,
      );
    }

    if (datos.estado) {
      setValue(
        "estado",
        datos.estado.toUpperCase(),
        opciones,
      );
    }

    if (datos.municipio) {
      setValue(
        "municipio",
        datos.municipio.toUpperCase(),
        opciones,
      );
    }

    if (datos.ciudad) {
      setValue(
        "ciudad",
        datos.ciudad.toUpperCase(),
        opciones,
      );
    }

    setValue("pais", "MÉXICO", opciones);
    setValue("paisNacimiento", "MÉXICO", opciones);
    setValue("nacionalidad", "MEXICANA", opciones);
    setValue("tipoPersona", "Física", opciones);
  }

  const limpiarFormulario = () => {
    reset({
      ...defaultValues,
      fechaEmision: limites.hoy,
    });
  };

  const onSubmit = async (data: FormData) => {
    console.log(data);

    alert(
      "Formulario listo. El siguiente paso será conectarlo al PDF.",
    );
  };

  return (
    <form
      className="space-y-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <AsistenteDocumental
  onAplicarDatos={aplicarDatosOCR}
/>
      <DatosGenerales
        register={register}
        limites={limites}
        mayusculas={mayusculas}
      />

      <Vehiculo
        register={register}
        mayusculas={mayusculas}
        opcional={opcional}
        control={control}
        setValue={setValue}
      />

      <PaquetesCoberturas
        register={register}
        control={control}
        setValue={setValue}
      />

      <CoberturasAdicionales
        register={register}
        control={control}
      />

      <Contratante
        register={register}
        mayusculas={mayusculas}
        control={control}
        setValue={setValue}
        errors={errors}
      />

      <Domicilio
        register={register}
        mayusculas={mayusculas}
        opcional={opcional}
        setValue={setValue}
        codigoPostalActual={codigoPostalObtenido}
      />

      <Contacto register={register} />

      <div className="flex flex-col justify-end gap-3 pb-10 sm:flex-row">
        <button
          type="button"
          onClick={limpiarFormulario}
          className="rounded-xl border border-[#071d36] bg-white px-6 py-3 font-bold text-[#071d36]"
        >
          Limpiar formulario
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-[#071d36] px-6 py-3 font-bold text-white disabled:opacity-60"
        >
          {isSubmitting
            ? "Procesando..."
            : "Generar PDF"}
        </button>
      </div>
    </form>
  );
}