"use client";

import type { CampoVistaPrevia } from "./tipos";

type VistaPreviaDatosProps = {
  titulo?: string;
  campos: CampoVistaPrevia[];
};

export default function VistaPreviaDatos({
  titulo = "Información extraída",
  campos,
}: VistaPreviaDatosProps) {
  if (campos.length === 0) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        No se encontraron datos suficientemente legibles para
        mostrar.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h3 className="font-semibold text-[#071d36]">
        {titulo}
      </h3>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {campos.map((campo) => (
          <div
            key={campo.campo}
            className="rounded-lg border border-gray-200 bg-gray-50 p-3"
          >
            <p className="text-xs font-semibold uppercase text-gray-500">
              {campo.etiqueta}
            </p>

            <p className="mt-1 break-words text-sm font-medium text-gray-900">
              {campo.valor}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}