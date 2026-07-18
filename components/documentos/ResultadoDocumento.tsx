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

export default function ResultadoDocumento({
  resultado,
  nombreArchivo,
}: ResultadoDocumentoProps) {
  return (
    <div className="rounded-lg border border-green-300 bg-green-50 p-4">
      <p className="font-semibold text-green-800">
        Documento identificado
      </p>

      <div className="mt-3 space-y-2 text-sm text-green-950">
        <p>
          <strong>Tipo:</strong>{" "}
          {nombresDocumentos[resultado.tipo]}
        </p>

        <p>
          <strong>Confianza:</strong>{" "}
          {Math.round(resultado.confianza * 100)}%
        </p>

        {nombreArchivo && (
          <p>
            <strong>Archivo:</strong> {nombreArchivo}
          </p>
        )}
      </div>

      {resultado.advertencias.length > 0 && (
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          <p className="font-semibold">Advertencias</p>

          <ul className="mt-2 list-disc space-y-1 pl-5">
            {resultado.advertencias.map(
              (advertencia, indice) => (
                <li key={`${advertencia}-${indice}`}>
                  {advertencia}
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </div>
  );
}