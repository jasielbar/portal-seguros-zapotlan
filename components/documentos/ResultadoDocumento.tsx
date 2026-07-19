"use client";

import type {
  ResultadoDocumento as ResultadoDocumentoTipo,
  TipoDocumento,
} from "./tipos";

type ResultadoDocumentoProps = {
  resultado: ResultadoDocumentoTipo;
  nombreArchivo?: string;
};

const nombresDocumentos: Record<TipoDocumento, string> = {
  tarjeta_circulacion: "Tarjeta de circulación",
  factura_vehiculo: "Factura de vehículo",
  poliza_seguro: "Póliza de seguro",
  constancia_fiscal: "Constancia de Situación Fiscal",
  ine: "Credencial INE",
  documento_desconocido: "Documento desconocido",
};

function normalizarConfianza(confianza: number): number {
  if (!Number.isFinite(confianza)) {
    return 0;
  }

  if (confianza <= 1) {
    return Math.round(confianza * 100);
  }

  return Math.round(confianza);
}

function obtenerEstiloConfianza(confianza: number) {
  if (confianza >= 90) {
    return {
      contenedor:
        "border-emerald-200 bg-emerald-50 text-emerald-800",
      etiqueta: "Confianza alta",
    };
  }

  if (confianza >= 70) {
    return {
      contenedor:
        "border-amber-200 bg-amber-50 text-amber-800",
      etiqueta: "Confianza media",
    };
  }

  return {
    contenedor: "border-red-200 bg-red-50 text-red-800",
    etiqueta: "Revisión recomendada",
  };
}

export default function ResultadoDocumento({
  resultado,
  nombreArchivo,
}: ResultadoDocumentoProps) {
  const confianza = normalizarConfianza(resultado.confianza);
  const estiloConfianza =
    obtenerEstiloConfianza(confianza);

  const advertencias = resultado.advertencias ?? [];

  const nombreDocumento =
    nombresDocumentos[resultado.tipo] ??
    "Documento desconocido";

  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-200 bg-gray-50 px-5 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Documento identificado
            </p>

            <h3 className="mt-1 text-lg font-semibold text-[#071d36]">
              {nombreDocumento}
            </h3>

            {nombreArchivo && (
              <p className="mt-1 break-all text-sm text-gray-600">
                {nombreArchivo}
              </p>
            )}
          </div>

          <div
            className={`w-fit rounded-full border px-3 py-1.5 text-xs font-semibold ${estiloConfianza.contenedor}`}
          >
            {estiloConfianza.etiqueta} · {confianza}%
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Tipo detectado
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-900">
            {nombreDocumento}
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Confianza general
          </p>

          <div className="mt-2 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-[#071d36] transition-all"
                style={{
                  width: `${Math.min(
                    Math.max(confianza, 0),
                    100,
                  )}%`,
                }}
              />
            </div>

            <span className="min-w-12 text-right text-sm font-semibold text-gray-900">
              {confianza}%
            </span>
          </div>
        </div>
      </div>

      {advertencias.length > 0 && (
        <div className="border-t border-gray-200 bg-amber-50 px-5 py-4">
          <p className="text-sm font-semibold text-amber-900">
            Advertencias del análisis
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-900">
            {advertencias.map(
              (advertencia, indice) => (
                <li key={`${advertencia}-${indice}`}>
                  {advertencia}
                </li>
              ),
            )}
          </ul>
        </div>
      )}

      {resultado.tipo === "documento_desconocido" && (
        <div className="border-t border-gray-200 bg-red-50 px-5 py-4 text-sm text-red-800">
          El sistema no pudo clasificar este archivo como uno
          de los documentos compatibles. Verifica que la
          imagen sea legible y que el documento esté completo.
        </div>
      )}
    </section>
  );
}