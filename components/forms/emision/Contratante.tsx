"use client";

import { useEffect } from "react";
import {
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import { useAutocompletarContratante } from "../../../lib/hooks/useAutocompletarContratante";
import type { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
  mayusculas: (
    name: keyof FormData,
    reglasAdicionales?: any,
  ) => ReturnType<UseFormRegister<FormData>>;
  control: Control<FormData>;
  setValue: UseFormSetValue<FormData>;
  errors: FieldErrors<FormData>;
}

export default function Contratante({
  register,
  mayusculas,
  control,
  setValue,
  errors,
}: Props) {
  const tipoPersona = useWatch({
    control,
    name: "tipoPersona",
    defaultValue: "Física",
  });

  const { validarCampoCURP, manejarCambioCURP } =
    useAutocompletarContratante({ setValue });

  useEffect(() => {
    if (tipoPersona === "Moral") {
      setValue("apellidos", "");
      setValue("nombre", "");
      setValue("fechaNacimiento", "");
      setValue("ocupacion", "");
      setValue("sexo", "");
      setValue("estadoCivil", "");
      setValue("curp", "");
      return;
    }

    setValue("razonSocial", "");
    setValue("fechaConstitucion", "");
    setValue("representanteLegal", "");
  }, [tipoPersona, setValue]);

  return (
    <Card
      title="Datos del contratante"
      subtitle="Información de la persona física o moral contratante."
    >
      <Select
        label="Tipo de persona"
        name="tipoPersona"
        options={["Física", "Moral"]}
        registration={register("tipoPersona")}
        required
      />

      <Input
        label="RFC"
        name="rfc"
        registration={mayusculas("rfc")}
        required
      />

      {tipoPersona === "Moral" ? (
        <>
          <Input
            label="Razón social"
            name="razonSocial"
            className="md:col-span-2"
            registration={mayusculas("razonSocial")}
            required
          />

          <Input
            label="Fecha de constitución"
            name="fechaConstitucion"
            type="date"
            registration={register("fechaConstitucion", {
              required: "La fecha de constitución es obligatoria.",
            })}
            required
          />

          <Input
            label="Representante legal"
            name="representanteLegal"
            className="md:col-span-2"
            registration={mayusculas("representanteLegal")}
            required
          />
        </>
      ) : (
        <>
          <Input
            label="Apellidos"
            name="apellidos"
            registration={mayusculas("apellidos")}
            required
          />

          <Input
            label="Nombre(s)"
            name="nombre"
            registration={mayusculas("nombre")}
            required
          />

          <Input
            label="Fecha de nacimiento"
            name="fechaNacimiento"
            type="date"
            registration={register("fechaNacimiento", {
              required: "La fecha de nacimiento es obligatoria.",
            })}
            required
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
            registration={register("ocupacion", {
              required: "La ocupación es obligatoria.",
            })}
            required
          />

          <Select
            label="Sexo"
            name="sexo"
            options={["Hombre", "Mujer"]}
            registration={register("sexo", {
              required: "El sexo es obligatorio.",
            })}
            required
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
            required
            maxLength={18}
            error={errors.curp?.message}
            registration={register("curp", {
              required: "La CURP es obligatoria.",
              validate: validarCampoCURP,
              onChange: manejarCambioCURP,
            })}
          />
        </>
      )}

      <Select
        label="Actividad política"
        name="actividadPolitica"
        options={["No", "Sí"]}
        registration={register("actividadPolitica", {
          required: "Selecciona una opción.",
        })}
        required
      />
    </Card>
  );
}