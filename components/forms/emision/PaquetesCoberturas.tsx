"use client";

import { useEffect } from "react";
import {
  useWatch,
  type Control,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import Card from "../../ui/Card";
import Select from "../../ui/Select";
import {
  PAQUETES_ASEGURADORAS,
  type Aseguradora,
} from "../../../lib/catalogs/paquetesAseguradoras";
import type { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
  control: Control<FormData>;
  setValue: UseFormSetValue<FormData>;
}

export default function PaquetesCoberturas({
  register,
  control,
  setValue,
}: Props) {
  const aseguradora = useWatch({
    control,
    name: "aseguradora",
  }) as Aseguradora | "";

  const paqueteSeleccionado = useWatch({
    control,
    name: "paqueteCobertura",
  });

  const aseguradoras = Object.keys(
    PAQUETES_ASEGURADORAS,
  ) as Aseguradora[];

  const paquetes = aseguradora
    ? PAQUETES_ASEGURADORAS[aseguradora]
    : [];

  useEffect(() => {
    setValue("paqueteCobertura", "", {
      shouldDirty: true,
      shouldValidate: true,
    });

    setValue("coberturasAdicionales", [], {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [aseguradora, setValue]);

  return (
    <Card
      title="Paquetes y coberturas"
      subtitle="Selecciona la aseguradora y el paquete contratado."
    >
      <Select
        label="Aseguradora"
        name="aseguradora"
        options={aseguradoras}
        registration={register("aseguradora", {
          required: "Selecciona una aseguradora.",
        })}
        required
      />

      <div className="md:col-span-3">
        <p className="mb-3 text-sm font-semibold text-[#071d36]">
          Paquete de cobertura
          <span className="ml-1 font-bold text-red-600">*</span>
        </p>

        {!aseguradora ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500">
            Selecciona primero una aseguradora para mostrar sus paquetes.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {paquetes.map((paquete) => {
              const seleccionado =
                paqueteSeleccionado === paquete.id;

              return (
                <label
                  key={paquete.id}
                  className={[
                    "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 transition",
                    seleccionado
                      ? "border-[#071d36] bg-[#071d36]/5 ring-2 ring-[#071d36]/10"
                      : "border-slate-300 bg-white hover:border-slate-400",
                  ].join(" ")}
                >
                  <input
                    type="radio"
                    value={paquete.id}
                    {...register("paqueteCobertura", {
                      required: "Selecciona un paquete de cobertura.",
                    })}
                    className="h-4 w-4 accent-[#071d36]"
                  />

                  <div>
                    <p className="text-sm font-bold text-[#071d36]">
                      {paquete.nombre}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {seleccionado
                        ? "Paquete seleccionado"
                        : "Seleccionar paquete"}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </Card>
  );
}