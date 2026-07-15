"use client";

import { useEffect } from "react";
import {
  useWatch,
  type Control,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import Card from "../../ui/Card";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import { useValidarVin } from "../../../lib/hooks/useValidarVin";
import type { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
  mayusculas: (
    name: keyof FormData,
    reglasAdicionales?: any,
  ) => ReturnType<UseFormRegister<FormData>>;
  opcional?: (name: keyof FormData) => ReturnType<UseFormRegister<FormData>>;
  control: Control<FormData>;
  setValue: UseFormSetValue<FormData>;
}

export default function Vehiculo({
  register,
  mayusculas,
  control,
  setValue,
}: Props) {
  const servicioVehiculo = useWatch({
    control,
    name: "servicioVehiculo",
  });

  const usoVehiculo = useWatch({
    control,
    name: "usoVehiculo",
  });

  const { validarCampoVIN, manejarCambioVIN } = useValidarVin();

  useEffect(() => {
    if (servicioVehiculo !== "Otro") {
      setValue("servicioOtro", "");
    }
  }, [servicioVehiculo, setValue]);

  useEffect(() => {
    if (usoVehiculo !== "Otro") {
      setValue("usoOtro", "");
    }
  }, [usoVehiculo, setValue]);

  return (
    <Card
      title="Datos del vehículo"
      subtitle="Características e identificación del vehículo asegurado."
    >
      <Input
        label="EMICAT / Llave del vehículo"
        name="llaveVehiculo"
        registration={mayusculas("llaveVehiculo")}
        required
      />

      <Select
        label="Tipo de vehículo"
        name="tipoVehiculo"
        options={[
          "Automóvil",
          "Pick Up Personal",
          "Pesados",
          "Transporte Público",
        ]}
        registration={register("tipoVehiculo", {
          required: "Selecciona el tipo de vehículo.",
        })}
        required
      />

      <Select
        label="Origen"
        name="origenVehiculo"
        options={[
          "Importado",
          "Nacional",
          "Fronterizo",
          "Legalizado",
        ]}
        registration={register("origenVehiculo", {
          required: "Selecciona el origen del vehículo.",
        })}
        required
      />

      <Select
        label="Servicio"
        name="servicioVehiculo"
        options={["Personal", "Comercial", "Otro"]}
        registration={register("servicioVehiculo", {
          required: "Selecciona el servicio del vehículo.",
        })}
        required
      />

      {servicioVehiculo === "Otro" && (
        <Input
          label="Especificar servicio"
          name="servicioOtro"
          registration={mayusculas("servicioOtro", {
            required: "Especifica el servicio del vehículo.",
          })}
          required
        />
      )}

      <Select
        label="Uso"
        name="usoVehiculo"
        options={["Personal / Familiar", "Otro"]}
        registration={register("usoVehiculo", {
          required: "Selecciona el uso del vehículo.",
        })}
        required
      />

      {usoVehiculo === "Otro" && (
        <Input
          label="Especificar uso"
          name="usoOtro"
          registration={mayusculas("usoOtro", {
            required: "Especifica el uso del vehículo.",
          })}
          required
        />
      )}

      <Select
        label="Número de ocupantes"
        name="numeroOcupantes"
        options={["2", "3", "4", "5", "7", "11", "13"]}
        registration={register("numeroOcupantes", {
          required: "Selecciona el número de ocupantes.",
        })}
        required
      />

      <Input
        label="Marca"
        name="marca"
        registration={mayusculas("marca")}
        required
      />

      <Input
        label="Modelo"
        name="modelo"
        registration={mayusculas("modelo")}
        required
      />

      <Input
        label="Submarca"
        name="submarca"
        registration={mayusculas("submarca")}
        required
      />

      <Input
        label="Versión / Transmisión"
        name="versionTransmision"
        className="md:col-span-2"
        registration={mayusculas("versionTransmision")}
        required
      />

      <Input
        label="Color"
        name="color"
        registration={mayusculas("color")}
        required
      />

      <Input
        label="No. Serie / VIN"
        name="vin"
        className="md:col-span-2"
        maxLength={17}
        required
        registration={register("vin", {
          required: "El VIN es obligatorio.",
          validate: validarCampoVIN,
          onChange: manejarCambioVIN,
        })}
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

      <div className="md:col-span-4">
        <p className="mb-3 text-sm font-semibold text-[#071d36]">
          Condiciones especiales
        </p>

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              {...register("esSalvamento")}
              className="h-4 w-4 rounded border-slate-300 accent-[#071d36]"
            />
            Salvamento
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              {...register("esLegalizado")}
              className="h-4 w-4 rounded border-slate-300 accent-[#071d36]"
            />
            Legalizado
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              {...register("esFronterizo")}
              className="h-4 w-4 rounded border-slate-300 accent-[#071d36]"
            />
            Fronterizo
          </label>
        </div>
      </div>
    </Card>
  );
}