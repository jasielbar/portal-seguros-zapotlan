"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import DatosGenerales from "./DatosGenerales";
import Vehiculo from "./Vehiculo";
import Contratante from "./Contratante";
import Domicilio from "./Domicilio";
import Contacto from "./Contacto";

export type FormData = {
  noCotizacion: string;
  fechaEmision: string;
  formaPago: string;
  inicioVigencia: string;
  fechaExpiracion: string;

  llaveVehiculo: string;
  tipoVehiculo: string;
  marca: string;
  modelo: string;
  submarca: string;
  versionTransmision: string;
  color: string;
  vin: string;
  motor: string;
  placas: string;

  tipoPersona: string;
  rfc: string;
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
  noCotizacion: "",
  fechaEmision: "",
  formaPago: "",
  inicioVigencia: "",
  fechaExpiracion: "",

  llaveVehiculo: "",
  tipoVehiculo: "",
  marca: "",
  modelo: "",
  submarca: "",
  versionTransmision: "",
  color: "",
  vin: "",
  motor: "",
  placas: "",

  tipoPersona: "Física",
  rfc: "",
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

function calcularFechaExpiracion(inicioVigencia: string): string {
  const [year, month, day] = inicioVigencia.split("-").map(Number);
  const yearExpiracion = year + 1;
  const ultimoDiaDelMes = new Date(yearExpiracion, month, 0).getDate();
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
  const { register, handleSubmit, watch, setValue, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
  defaultValues: {
    tipoPersona: "Física", // Arranca por defecto en Física
    // ... tus otros defaultValues
  },
  shouldUnregister: true, // <- ¡ESTA LÍNEA ES LA MAGIA!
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

    const expiracion = calcularFechaExpiracion(inicioVigencia);
    setValue("fechaExpiracion", expiracion);
  }, [inicioVigencia, setValue]);

  // Corregido: Le asignamos el tipo 'any' explícitamente para evitar el error de TS
  const mayusculas = (name: keyof FormData, reglasAdicionales: any = {}) =>
    register(name, {
      required: true,
      setValueAs: (value) =>
        typeof value === "string" ? value.toUpperCase() : value,
      ...reglasAdicionales,
    });

  // 2. Para los 5 campos que tú me pediste que fueran OPCIONALES
  const opcional = (name: keyof FormData) =>
    register(name, {
      required: false, // <- Esto los deja libres
      setValueAs: (value) =>
        typeof value === "string" ? value.toUpperCase() : value,
    });
  const limpiarFormulario = () => {
    reset({
      ...defaultValues,
      fechaEmision: limites.hoy,
    });
  };

  const onSubmit = async (data: FormData) => {
    console.log(data);
    alert("Formulario listo. El siguiente paso será conectarlo al PDF.");
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <DatosGenerales register={register} limites={limites} mayusculas={mayusculas} />
      <Vehiculo mayusculas={mayusculas} opcional={opcional} /> {/* <- Añadimos opcional */}
      <Contratante register={register} mayusculas={mayusculas} watch={watch}/>
      
      <Domicilio 
        register={register} 
        mayusculas={mayusculas} 
        opcional={opcional} // <- Añadimos opcional
        setValue={setValue} 
        codigoPostalActual={codigoPostalObtenido} 
      />
      
      {/* Para contacto, como todo es obligatorio menos el correo que va en minúsculas: */}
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
          {isSubmitting ? "Procesando..." : "Generar PDF"}
        </button>
      </div>
    </form>
  );
}