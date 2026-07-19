"use client";

import DocumentManager from "./DocumentManager";

import type {
  DatosFormularioOCR,
} from "./tipos";

type AsistenteDocumentalProps = {
  onAplicarDatos: (
    datos: DatosFormularioOCR,
  ) => void;
};

export default function AsistenteDocumental({
  onAplicarDatos,
}: AsistenteDocumentalProps) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-[#071d36]">
          Asistente inteligente de captura
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          Selecciona uno o varios documentos para identificarlos,
          extraer su información y aplicarla al formulario.
        </p>
      </div>

      <DocumentManager
        onAplicarDatos={onAplicarDatos}
      />
    </section>
  );
}