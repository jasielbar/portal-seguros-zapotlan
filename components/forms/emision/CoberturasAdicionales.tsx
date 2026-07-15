"use client";

import { useWatch, type Control, type UseFormRegister } from "react-hook-form";

import Card from "../../ui/Card";
import {
  COBERTURAS_POR_ASEGURADORA,
  type CoberturaAseguradora,
} from "../../../lib/catalogs/coberturasPorAseguradora";
import {
  CONCEPTOS_COBERTURA,
  type ConceptoCoberturaId,
} from "../../../lib/catalogs/conceptosCobertura";
import type { FormData } from "./FormularioEmision";

interface Props {
  register: UseFormRegister<FormData>;
  control: Control<FormData>;
}

type CoberturaOrganizada = {
  id: ConceptoCoberturaId;
  nombre: string;
  descripcion: string;
};

export default function CoberturasAdicionales({
  register,
  control,
}: Props) {
  const aseguradora = useWatch({
    control,
    name: "aseguradora",
  });

  if (!aseguradora) {
    return (
      <Card
        title="Coberturas adicionales"
        subtitle="Selecciona primero una aseguradora para mostrar las coberturas disponibles."
      >
        <div className="md:col-span-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500">
          Las coberturas adicionales aparecerán después de seleccionar la
          aseguradora.
        </div>
      </Card>
    );
  }

  const coberturasAseguradora =
    COBERTURAS_POR_ASEGURADORA[
      aseguradora as keyof typeof COBERTURAS_POR_ASEGURADORA
    ];

  const coberturas = Object.entries(
    coberturasAseguradora,
  ) as [ConceptoCoberturaId, CoberturaAseguradora][];

  const coberturasPorCategoria = coberturas.reduce<
    Record<string, CoberturaOrganizada[]>
  >((categorias, [id, cobertura]) => {
    const concepto = CONCEPTOS_COBERTURA[id];

    if (!concepto) return categorias;

    if (!categorias[concepto.categoria]) {
      categorias[concepto.categoria] = [];
    }

    categorias[concepto.categoria].push({
      id,
      nombre: cobertura.nombreComercial,
      descripcion:
        cobertura.descripcionCliente ||
        "La descripción de esta cobertura se agregará posteriormente.",
    });

    return categorias;
  }, {});

  const categorias = Object.entries(coberturasPorCategoria);

  return (
    <Card
      title="Coberturas adicionales"
      subtitle={`Selecciona las coberturas adicionales contratadas con ${aseguradora}.`}
    >
      {categorias.length === 0 ? (
        <div className="md:col-span-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm text-slate-500">
          Todavía no hay coberturas adicionales registradas para esta
          aseguradora.
        </div>
      ) : (
        <div className="md:col-span-4 space-y-4">
          {categorias.map(([categoria, coberturasCategoria]) => (
            <details
              key={categoria}
              open
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <summary className="cursor-pointer select-none bg-slate-50 px-4 py-3 font-bold text-[#071d36]">
                {categoria}
                <span className="ml-2 text-xs font-normal text-slate-500">
                  ({coberturasCategoria.length})
                </span>
              </summary>

              <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2">
                {coberturasCategoria.map((cobertura) => (
                  <label
                    key={cobertura.id}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-[#071d36]/40 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      value={cobertura.id}
                      {...register("coberturasAdicionales")}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#071d36]"
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-800">
                        {cobertura.nombre}
                      </span>
                    </span>

                    <button
                      type="button"
                      title={cobertura.descripcion}
                      aria-label={`Información sobre ${cobertura.nombre}`}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-500 hover:border-[#071d36] hover:text-[#071d36]"
                    >
                      i
                    </button>
                  </label>
                ))}
              </div>
            </details>
          ))}
        </div>
      )}
    </Card>
  );
}