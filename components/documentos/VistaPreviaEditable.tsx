"use client";

import type { CampoVistaPrevia } from "./tipos";

type VistaPreviaEditableProps = {
  titulo: string;
  campos: CampoVistaPrevia[];
  onCambiar: (campos: CampoVistaPrevia[]) => void;
};

function obtenerClaseConfianza(confianza: number) {
  if (confianza >= 80) {
    return "border-green-200 bg-green-50 text-green-800";
  }

  if (confianza >= 50) {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }

  return "border-red-200 bg-red-50 text-red-800";
}

function obtenerTextoConfianza(confianza: number) {
  if (confianza >= 80) {
    return "Alta";
  }

  if (confianza >= 50) {
    return "Media";
  }

  return "Baja";
}

export default function VistaPreviaEditable({
  titulo,
  campos,
  onCambiar,
}: VistaPreviaEditableProps) {
  function actualizarCampo(
    indice: number,
    nuevoValor: string,
  ) {
    const nuevosCampos = campos.map(
      (campo, posicion) => {
        if (posicion !== indice) {
          return campo;
        }

        return {
          ...campo,
          valor: nuevoValor,
        };
      },
    );

    onCambiar(nuevosCampos);
  }

  if (campos.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <p className="text-sm text-gray-600">
          No se encontraron campos para mostrar.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-200 px-5 py-4">
        <h3 className="font-semibold text-[#071d36]">
          {titulo}
        </h3>

        <p className="mt-1 text-sm text-gray-600">
          Revisa y corrige la información antes de aplicarla
          al formulario.
        </p>
      </div>

      <div className="space-y-4 p-5">
        {campos.map((campo, indice) => {
          const idCampo = `campo-ocr-${campo.campo}-${indice}`;

          return (
            <div
              key={`${campo.campo}-${indice}`}
              className="rounded-lg border border-gray-200 p-4"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={idCampo}
                  className="text-sm font-medium text-gray-800"
                >
                  {campo.etiqueta}
                </label>

                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium ${obtenerClaseConfianza(
                    campo.confianza,
                  )}`}
                >
                  Confianza{" "}
                  {obtenerTextoConfianza(
                    campo.confianza,
                  )}
                  : {Math.round(campo.confianza)}%
                </span>
              </div>

              <input
                id={idCampo}
                type="text"
                value={campo.valor}
                onChange={(evento) =>
                  actualizarCampo(
                    indice,
                    evento.target.value,
                  )
                }
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10"
              />

              {campo.observaciones && (
                <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
                  <p className="text-xs leading-5 text-amber-900">
                    <span className="font-semibold">
                      Observación:
                    </span>{" "}
                    {campo.observaciones}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}