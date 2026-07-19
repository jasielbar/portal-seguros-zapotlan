"use client";

import BotonAplicar from "./BotonAplicar";
import ResultadoDocumento from "./ResultadoDocumento";
import VistaPreviaEditable from "./VistaPreviaEditable";

import type {
  CampoVistaPrevia,
  RespuestaDocumentoAPI,
} from "./tipos";

export type DocumentoProcesado = {
  id: string;
  archivo: File;
  respuesta: RespuestaDocumentoAPI | null;
  campos: CampoVistaPrevia[];
  aplicado: boolean;
  error: string;
};

type DocumentCardProps = {
  documento: DocumentoProcesado;
  onCambiarCampos: (
    id: string,
    campos: CampoVistaPrevia[],
  ) => void;
  onAplicar: (id: string) => void;
};

function obtenerTitulo(
  documento: DocumentoProcesado,
): string {
  const tipo =
    documento.respuesta?.resultado?.tipo;

  if (tipo === "ine") {
    return "Información extraída de la INE";
  }

  if (
    tipo ===
    "tarjeta_circulacion"
  ) {
    return "Información extraída de la tarjeta de circulación";
  }

  return "Información extraída";
}

export default function DocumentCard({
  documento,
  onCambiarCampos,
  onAplicar,
}: DocumentCardProps) {
  const resultado =
    documento.respuesta?.resultado;

  const datosTarjeta =
  resultado?.tipo === "tarjeta_circulacion"
    ? resultado.datosTarjetaCirculacion
    : null;

const procedencia =
  datosTarjeta?.procedencia?.valor ?? null;
  if (documento.error) {
    return (
      <article className="rounded-xl border border-red-200 bg-red-50 p-4">
        <p className="font-semibold text-red-900">
          {documento.archivo.name}
        </p>

        <p className="mt-1 text-sm text-red-800">
          {documento.error}
        </p>
      </article>
    );
  }

  if (!resultado) {
    return null;
  }

  return (
    <article className="space-y-5 rounded-xl border border-gray-200 bg-white p-5">
      <ResultadoDocumento
        resultado={resultado}
        nombreArchivo={
          documento.respuesta?.nombre ??
          documento.archivo.name
        }
      />

      {documento.campos.length > 0 ? (
        <>
          <VistaPreviaEditable
            titulo={obtenerTitulo(
              documento,
            )}
            campos={documento.campos}
            onCambiar={(campos) =>
              onCambiarCampos(
                documento.id,
                campos,
              )
            }
          />

          <BotonAplicar
            aplicado={
              documento.aplicado
            }
            deshabilitado={
              documento.campos
                .length === 0
            }
            cargando={false}
            onAplicar={() =>
              onAplicar(
                documento.id,
              )
            }
          />
        </>
      ) : (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
          El documento fue identificado, pero todavía no está
          habilitada la aplicación de datos para este tipo de archivo.
        </div>
      )}

      {procedencia && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">
            Procedencia detectada
          </p>

          <p className="mt-1">
            {procedencia}
          </p>

          <p className="mt-2 text-xs leading-5">
            Puede revisarse y editarse, pero todavía no se aplicará
            porque el formulario no tiene un campo de procedencia.
          </p>
        </div>
      )}
    </article>
  );
}