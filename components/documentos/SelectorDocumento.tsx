"use client";

import {
  type ChangeEvent,
  useRef,
} from "react";

type SelectorDocumentoProps = {
  archivo: File | null;
  cargando: boolean;
  onSeleccionarArchivo: (
    archivo: File | null,
  ) => void;
  onAnalizar: () => void;
};

const TAMANO_MAXIMO_MB = 20;

const TAMANO_MAXIMO_BYTES =
  TAMANO_MAXIMO_MB * 1024 * 1024;

const TIPOS_PERMITIDOS = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
];

const EXTENSIONES_PERMITIDAS = [
  "pdf",
  "jpg",
  "jpeg",
  "png",
  "webp",
];

function formatearTamano(
  bytes: number,
): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(
      bytes / 1024
    ).toFixed(1)} KB`;
  }

  return `${(
    bytes /
    (1024 * 1024)
  ).toFixed(1)} MB`;
}

function obtenerExtension(
  nombreArchivo: string,
): string {
  const partes =
    nombreArchivo.split(".");

  if (partes.length < 2) {
    return "";
  }

  return (
    partes
      .at(-1)
      ?.toLowerCase() ?? ""
  );
}

function esArchivoPermitido(
  archivo: File,
): boolean {
  if (
    TIPOS_PERMITIDOS.includes(
      archivo.type,
    )
  ) {
    return true;
  }

  const extension =
    obtenerExtension(
      archivo.name,
    );

  return EXTENSIONES_PERMITIDAS.includes(
    extension,
  );
}

export default function SelectorDocumento({
  archivo,
  cargando,
  onSeleccionarArchivo,
  onAnalizar,
}: SelectorDocumentoProps) {
  const inputRef =
    useRef<HTMLInputElement | null>(
      null,
    );

  function abrirSelector() {
    if (cargando) {
      return;
    }

    inputRef.current?.click();
  }

  function manejarSeleccion(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    const archivoSeleccionado =
      evento.target.files?.[0] ??
      null;

    if (!archivoSeleccionado) {
      onSeleccionarArchivo(null);
      return;
    }

    if (
      !esArchivoPermitido(
        archivoSeleccionado,
      )
    ) {
      window.alert(
        "Formato no permitido. Selecciona un archivo PDF, JPG, PNG o WEBP.",
      );

      evento.target.value = "";
      onSeleccionarArchivo(null);
      return;
    }

    if (
      archivoSeleccionado.size >
      TAMANO_MAXIMO_BYTES
    ) {
      window.alert(
        `El archivo supera el límite de ${TAMANO_MAXIMO_MB} MB.`,
      );

      evento.target.value = "";
      onSeleccionarArchivo(null);
      return;
    }

    onSeleccionarArchivo(
      archivoSeleccionado,
    );
  }

  function eliminarArchivo() {
    if (cargando) {
      return;
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onSeleccionarArchivo(null);
  }

  const botonAnalizarDeshabilitado =
    !archivo || cargando;

  const claseBotonAnalizar =
    botonAnalizarDeshabilitado
      ? "flex w-full cursor-not-allowed items-center justify-center rounded-lg bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-500 transition"
      : "flex w-full items-center justify-center rounded-lg bg-[#071d36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b2b52]";

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        onChange={
          manejarSeleccion
        }
        disabled={cargando}
        className="hidden"
      />

      {!archivo ? (
        <button
          type="button"
          onClick={abrirSelector}
          disabled={cargando}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center transition hover:border-[#071d36] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#071d36] text-xl text-white">
            ↑
          </span>

          <span className="mt-4 text-base font-semibold text-[#071d36]">
            Seleccionar documento
          </span>

          <span className="mt-1 text-sm text-gray-600">
            Selecciona un archivo
            desde tu equipo.
          </span>

          <span className="mt-3 text-xs text-gray-500">
            PDF, JPG, PNG o WEBP
            · máximo{" "}
            {TAMANO_MAXIMO_MB} MB
          </span>
        </button>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Archivo seleccionado
              </p>

              <p className="mt-1 truncate text-sm font-semibold text-[#071d36]">
                {archivo.name}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {formatearTamano(
                  archivo.size,
                )}
              </p>
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={abrirSelector}
                disabled={cargando}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cambiar
              </button>

              <button
                type="button"
                onClick={
                  eliminarArchivo
                }
                disabled={cargando}
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Quitar
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onAnalizar}
        disabled={
          botonAnalizarDeshabilitado
        }
        className={
          claseBotonAnalizar
        }
      >
        {cargando
          ? "Analizando documento..."
          : "Analizar documento"}
      </button>

      {cargando && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
          El documento está siendo
          identificado y procesado.
          Este procedimiento puede
          tardar unos segundos.
        </div>
      )}
    </div>
  );
}