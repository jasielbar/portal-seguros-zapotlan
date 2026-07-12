"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";

import Card from "../ui/Card";
import Input from "../ui/Input";
import Select from "../ui/Select";

type FormData = {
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
    formState: { isSubmitting },
  } = useForm<FormData>({
    defaultValues,
  });

  const inicioVigencia = watch("inicioVigencia");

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

  const mayusculas = (name: keyof FormData) =>
    register(name, {
      setValueAs: (value) =>
        typeof value === "string"
          ? value.toUpperCase()
          : value,
    });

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
      <Card
        title="Datos generales"
        subtitle="Información básica de la solicitud y vigencia."
      >
        <Input
          label="No. de cotización"
          name="noCotizacion"
          registration={mayusculas("noCotizacion")}
        />

        <Input
          label="Fecha de emisión"
          name="fechaEmision"
          type="date"
          readOnly
          registration={register("fechaEmision")}
        />

        <Select
          label="Forma de pago"
          name="formaPago"
          options={[
            "Anual",
            "Semestral",
            "Trimestral",
            "Mensual",
            "6 MSI",
            "12 MSI",
          ]}
          registration={register("formaPago")}
        />

        <Input
          label="Inicio de vigencia"
          name="inicioVigencia"
          type="date"
          min={limites.minimoInicioVigencia}
          registration={register("inicioVigencia")}
        />

        <Input
          label="Fecha de expiración"
          name="fechaExpiracion"
          type="date"
          readOnly
          registration={register("fechaExpiracion")}
        />

        <Select
          label="Tamaño del PDF"
          name="tamanoPapel"
          options={["Letter", "Legal"]}
          registration={register("tamanoPapel")}
        />
      </Card>

      <Card
        title="Datos del vehículo"
        subtitle="Características e identificación del vehículo asegurado."
      >
        <Input
          label="Llave del vehículo"
          name="llaveVehiculo"
          registration={mayusculas("llaveVehiculo")}
        />

        <Input
          label="Tipo"
          name="tipoVehiculo"
          registration={mayusculas("tipoVehiculo")}
        />

        <Input
          label="Marca"
          name="marca"
          registration={mayusculas("marca")}
        />

        <Input
          label="Modelo"
          name="modelo"
          registration={mayusculas("modelo")}
        />

        <Input
          label="Submarca"
          name="submarca"
          registration={mayusculas("submarca")}
        />

        <Input
          label="Versión / Transmisión"
          name="versionTransmision"
          className="md:col-span-2"
          registration={mayusculas("versionTransmision")}
        />

        <Input
          label="Color"
          name="color"
          registration={mayusculas("color")}
        />

        <Input
          label="No. Serie / VIN"
          name="vin"
          className="md:col-span-2"
          registration={mayusculas("vin")}
        />

        <Input
          label="No. de motor"
          name="motor"
          registration={mayusculas("motor")}
        />

        <Input
          label="Placas"
          name="placas"
          registration={mayusculas("placas")}
        />
      </Card>

      <Card
        title="Datos del contratante"
        subtitle="Información de la persona física o moral contratante."
      >
        <Select
          label="Tipo de persona"
          name="tipoPersona"
          options={["Física", "Moral"]}
          registration={register("tipoPersona")}
        />

        <Input
          label="RFC"
          name="rfc"
          registration={mayusculas("rfc")}
        />

        <Input
          label="Apellidos"
          name="apellidos"
          registration={mayusculas("apellidos")}
        />

        <Input
          label="Nombre(s)"
          name="nombre"
          registration={mayusculas("nombre")}
        />

        <Input
          label="Fecha de nacimiento"
          name="fechaNacimiento"
          type="date"
          registration={register("fechaNacimiento")}
        />

        <Select
          label="Ocupación"
          name="ocupacion"
          options={[
            "Profesionista",
            "Empleado",
            "Comerciante",
            "Empresario",
            "Estudiante",
            "Otro",
          ]}
          registration={register("ocupacion")}
        />

        <Select
          label="Sexo"
          name="sexo"
          options={["Hombre", "Mujer"]}
          registration={register("sexo")}
        />

        <Select
          label="Estado civil"
          name="estadoCivil"
          options={[
            "Soltero/a",
            "Casado/a",
            "Divorciado/a",
            "Viudo/a",
            "Unión libre",
          ]}
          registration={register("estadoCivil")}
        />

        <Input
          label="CURP"
          name="curp"
          className="md:col-span-2"
          registration={mayusculas("curp")}
        />

        <Select
          label="Actividad política"
          name="actividadPolitica"
          options={["No", "Sí"]}
          registration={register("actividadPolitica")}
        />
      </Card>

      <Card
        title="Domicilio"
        subtitle="Domicilio fiscal o particular del contratante."
      >
        <Input
          label="Código postal"
          name="codigoPostal"
          registration={register("codigoPostal")}
        />

        <Select
          label="Colonia"
          name="colonia"
          options={[]}
          registration={register("colonia")}
        />

        <Input
          label="Dirección / Calle"
          name="direccion"
          className="md:col-span-2"
          registration={mayusculas("direccion")}
        />

        <Input
          label="Número exterior"
          name="numeroExterior"
          registration={mayusculas("numeroExterior")}
        />

        <Input
          label="Número interior"
          name="numeroInterior"
          registration={mayusculas("numeroInterior")}
        />

        <Input
          label="País"
          name="pais"
          readOnly
          registration={register("pais")}
        />

        <Input
          label="Estado"
          name="estado"
          registration={mayusculas("estado")}
        />

        <Input
          label="Municipio / Delegación"
          name="municipio"
          registration={mayusculas("municipio")}
        />

        <Input
          label="Ciudad / Población"
          name="ciudad"
          registration={mayusculas("ciudad")}
        />

        <Input
          label="País de nacimiento"
          name="paisNacimiento"
          registration={mayusculas("paisNacimiento")}
        />

        <Input
          label="Nacionalidad"
          name="nacionalidad"
          registration={mayusculas("nacionalidad")}
        />
      </Card>

      <Card
        title="Contacto"
        subtitle="Datos de contacto y observaciones."
      >
        <Input
          label="Celular"
          name="celular"
          type="tel"
          registration={register("celular")}
        />

        <Input
          label="Correo electrónico"
          name="correo"
          type="email"
          className="md:col-span-2"
          registration={register("correo", {
            setValueAs: (value) =>
              typeof value === "string"
                ? value.toLowerCase()
                : value,
          })}
        />

        <div className="md:col-span-4">
          <label
            htmlFor="observaciones"
            className="mb-2 block text-sm font-semibold text-[#071d36]"
          >
            Observaciones
          </label>

          <textarea
            id="observaciones"
            {...register("observaciones")}
            className="min-h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10"
          />
        </div>
      </Card>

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