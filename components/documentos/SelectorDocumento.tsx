"use client";

import { type ChangeEvent, useRef } from "react";

type SelectorDocumentoProps = {
  archivos: File[];
  cargando: boolean;
  onSeleccionarArchivos: (
    archivos: File[],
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
  archivos,
  cargando,
  onSeleccionarArchivos,
  onAnalizar,
}: SelectorDocumentoProps) {
  const inputRef =
    useRef<HTMLInputElement | null>(
      null,
    );

  function abrirSelector() {
    if (cargando) return;

    inputRef.current?.click();
  }

  function manejarSeleccion(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    const seleccionados = Array.from(
      evento.target.files ?? [],
    );

    if (seleccionados.length === 0) {
      onSeleccionarArchivos([]);
      return;
    }

    const archivosValidos: File[] = [];

    for (const archivo of seleccionados) {
      if (
        !esArchivoPermitido(archivo)
      ) {
        window.alert(
          `"${archivo.name}" no tiene un formato permitido.`,
        );
        continue;
      }

      if (
        archivo.size >
        TAMANO_MAXIMO_BYTES
      ) {
        window.alert(
          `"${archivo.name}" supera el límite de ${TAMANO_MAXIMO_MB} MB.`,
        );
        continue;
      }

      archivosValidos.push(archivo);
    }

    onSeleccionarArchivos(
      archivosValidos,
    );
  }

  function eliminarArchivo(
    indice: number,
  ) {
    if (cargando) return;

    const nuevos = [...archivos];

    nuevos.splice(indice, 1);

    if (
      nuevos.length === 0 &&
      inputRef.current
    ) {
      inputRef.current.value = "";
    }

    onSeleccionarArchivos(nuevos);
  }

  const botonAnalizarDeshabilitado =
    archivos.length === 0 ||
    cargando;

  const claseBotonAnalizar =
    botonAnalizarDeshabilitado
      ? "flex w-full cursor-not-allowed items-center justify-center rounded-lg bg-gray-300 px-5 py-3 text-sm font-semibold text-gray-500 transition"
      : "flex w-full items-center justify-center rounded-lg bg-[#071d36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b2b52]";

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        onChange={
          manejarSeleccion
        }
        disabled={cargando}
        className="hidden"
      />

      {archivos.length === 0 ? (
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
            Seleccionar documentos
          </span>

          <span className="mt-1 text-sm text-gray-600">
            Puedes seleccionar uno o
            varios archivos.
          </span>

          <span className="mt-3 text-xs text-gray-500">
            PDF, JPG, PNG o WEBP ·
            máximo {TAMANO_MAXIMO_MB} MB
            por archivo
          </span>
        </button>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Documentos
                seleccionados
              </p>

              <p className="text-sm font-semibold text-[#071d36]">
                {archivos.length}{" "}
                documento
                {archivos.length !== 1
                  ? "s"
                  : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={abrirSelector}
              disabled={cargando}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              Agregar más
            </button>
          </div>

          <div className="space-y-3">
            {archivos.map(
              (
                archivo,
                indice,
              ) => (
                <div
                  key={`${archivo.name}-${indice}`}
                  className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#071d36]">
                      {archivo.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {formatearTamano(
                        archivo.size,
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      eliminarArchivo(
                        indice,
                      )
                    }
                    disabled={
                      cargando
                    }
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                  >
                    Quitar
                  </button>
                </div>
              ),
            )}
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
          ? "Analizando documentos..."
          : `Analizar ${archivos.length} documento${
              archivos.length !== 1
                ? "s"
                : ""
            }`}
      </button>

      {cargando && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
          Los documentos están siendo
          identificados y procesados.
          Este procedimiento puede
          tardar unos segundos.
        </div>
      )}
    </div>
  );
}