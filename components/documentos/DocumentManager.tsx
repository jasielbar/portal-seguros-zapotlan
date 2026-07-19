"use client";

import {
  useState,
} from "react";

import { normalizarTarjetaCirculacion } from "@/lib/documentos/normalizadores/tarjetaCirculacion";

import DocumentCard, {
  type DocumentoProcesado,
} from "./DocumentCard";

import SelectorDocumento from "./SelectorDocumento";

import type {
  CampoOCR,
  CampoVistaPrevia,
  DatosFormularioOCR,
  DatosINE,
  DatosTarjetaCirculacion,
  RespuestaDocumentoAPI,
} from "./tipos";

type DocumentManagerProps = {
  onAplicarDatos: (
    datos: DatosFormularioOCR,
  ) => void;
};

const etiquetasINE: Record<
  keyof DatosINE,
  string
> = {
  nombre: "Nombre",
  apellidos: "Apellidos",
  curp: "CURP",
  fechaNacimiento:
    "Fecha de nacimiento",
  sexo: "Sexo",
  direccion: "Calle",
  numeroExterior:
    "Número exterior",
  numeroInterior:
    "Número interior",
  colonia: "Colonia",
  codigoPostal:
    "Código postal",
  municipio: "Municipio",
  ciudad: "Ciudad",
  estado: "Estado",
};

const etiquetasTarjeta: Record<
  keyof DatosTarjetaCirculacion,
  string
> = {
  vin: "NIV / VIN",
  marca: "Marca",
  modelo: "Modelo",
  placas: "Placas",
  motor: "Número de motor",
  procedencia: "Procedencia",
};

function crearCampoOCR<T>(
  valor: T | null,
  confianza = 0,
  observaciones: string | null = null,
): CampoOCR<T> {
  return {
    valor,
    confianza,
    observaciones,
  };
}

function obtenerCampos<
  T extends object,
>(
  datos: T,
  etiquetas: Record<
    keyof T,
    string
  >,
): CampoVistaPrevia[] {
  return (
    Object.entries(datos) as Array<
      [
        keyof T,
        CampoOCR<unknown>,
      ]
    >
  )
    .filter(
      ([, campo]) =>
        campo?.valor !== null &&
        campo?.valor !== undefined &&
        campo.valor !== "",
    )
    .map(
      ([nombre, campo]) => ({
        campo: String(nombre),
        etiqueta:
          etiquetas[nombre],
        valor: String(
          campo.valor ?? "",
        ),
        confianza:
          campo.confianza ?? 0,
        observaciones:
          campo.observaciones ??
          null,
      }),
    );
}

function convertirCampos(
  campos: CampoVistaPrevia[],
): Record<
  string,
  CampoVistaPrevia
> {
  return Object.fromEntries(
    campos.map((campo) => [
      campo.campo,
      campo,
    ]),
  );
}

function obtenerCampo(
  campos: Record<
    string,
    CampoVistaPrevia
  >,
  nombre: string,
): CampoOCR<string> {
  const campo =
    campos[nombre];

  if (!campo) {
    return crearCampoOCR<string>(
      null,
    );
  }

  return crearCampoOCR(
    campo.valor.trim() ||
      null,
    campo.confianza,
    campo.observaciones,
  );
}

function construirINE(
  campos: CampoVistaPrevia[],
): DatosINE {
  const valores =
    convertirCampos(campos);

  const sexoTexto =
    valores.sexo?.valor
      ?.trim()
      .toUpperCase();

  const sexo =
    sexoTexto ===
      "MASCULINO" ||
    sexoTexto ===
      "FEMENINO"
      ? sexoTexto
      : null;

  return {
    nombre: obtenerCampo(
      valores,
      "nombre",
    ),
    apellidos: obtenerCampo(
      valores,
      "apellidos",
    ),
    curp: obtenerCampo(
      valores,
      "curp",
    ),
    fechaNacimiento:
      obtenerCampo(
        valores,
        "fechaNacimiento",
      ),
    sexo: crearCampoOCR(
      sexo,
      valores.sexo
        ?.confianza ?? 0,
      valores.sexo
        ?.observaciones ??
        null,
    ),
    direccion: obtenerCampo(
      valores,
      "direccion",
    ),
    numeroExterior:
      obtenerCampo(
        valores,
        "numeroExterior",
      ),
    numeroInterior:
      obtenerCampo(
        valores,
        "numeroInterior",
      ),
    colonia: obtenerCampo(
      valores,
      "colonia",
    ),
    codigoPostal:
      obtenerCampo(
        valores,
        "codigoPostal",
      ),
    municipio: obtenerCampo(
      valores,
      "municipio",
    ),
    ciudad: obtenerCampo(
      valores,
      "ciudad",
    ),
    estado: obtenerCampo(
      valores,
      "estado",
    ),
  };
}

function construirTarjeta(
  campos: CampoVistaPrevia[],
): DatosTarjetaCirculacion {
  const valores =
    convertirCampos(campos);

  return {
    vin: obtenerCampo(
      valores,
      "vin",
    ),
    marca: obtenerCampo(
      valores,
      "marca",
    ),
    modelo: obtenerCampo(
      valores,
      "modelo",
    ),
    placas: obtenerCampo(
      valores,
      "placas",
    ),
    motor: obtenerCampo(
      valores,
      "motor",
    ),
    procedencia:
      obtenerCampo(
        valores,
        "procedencia",
      ),
  };
}

function normalizarINE(
  datos: DatosINE,
): DatosFormularioOCR {
  const resultado: DatosFormularioOCR =
    {};

  const mayusculas = (
    valor: string | null,
  ) =>
    valor
      ?.trim()
      .toUpperCase();

  if (datos.nombre.valor) {
    resultado.nombre =
      mayusculas(
        datos.nombre.valor,
      );
  }

  if (datos.apellidos.valor) {
    resultado.apellidos =
      mayusculas(
        datos.apellidos.valor,
      );
  }

  if (datos.curp.valor) {
    resultado.curp =
      datos.curp.valor
        .replace(/\s/g, "")
        .toUpperCase();
  }

  if (
    datos.fechaNacimiento
      .valor
  ) {
    resultado.fechaNacimiento =
      datos.fechaNacimiento.valor.trim();
  }

  if (datos.sexo.valor) {
    resultado.sexo =
      datos.sexo.valor;
  }

  if (datos.direccion.valor) {
    resultado.direccion =
      mayusculas(
        datos.direccion.valor,
      );
  }

  if (
    datos.numeroExterior
      .valor
  ) {
    resultado.numeroExterior =
      mayusculas(
        datos.numeroExterior.valor,
      );
  }

  if (
    datos.numeroInterior
      .valor
  ) {
    resultado.numeroInterior =
      mayusculas(
        datos.numeroInterior.valor,
      );
  }

  if (datos.colonia.valor) {
    resultado.colonia =
      mayusculas(
        datos.colonia.valor,
      );
  }

  if (
    datos.codigoPostal
      .valor
  ) {
    resultado.codigoPostal =
      datos.codigoPostal.valor
        .replace(/\D/g, "")
        .slice(0, 5);
  }

  if (datos.municipio.valor) {
    resultado.municipio =
      mayusculas(
        datos.municipio.valor,
      );
  }

  if (datos.ciudad.valor) {
    resultado.ciudad =
      mayusculas(
        datos.ciudad.valor,
      );
  }

  if (datos.estado.valor) {
    resultado.estado =
      mayusculas(
        datos.estado.valor,
      );
  }

  return resultado;
}

function crearId(
  archivo: File,
  indice: number,
): string {
  return [
    archivo.name,
    archivo.size,
    archivo.lastModified,
    indice,
  ].join("-");
}

function obtenerCamposRespuesta(
  respuesta: RespuestaDocumentoAPI,
): CampoVistaPrevia[] {
  const resultado =
    respuesta.resultado;

  if (!resultado) {
    return [];
  }

  if (
  resultado.tipo === "ine" &&
  resultado.datosIne
) {
  return obtenerCampos(
    resultado.datosIne,
    etiquetasINE,
  );
}

  if (
  resultado.tipo === "tarjeta_circulacion" &&
  resultado.datosTarjetaCirculacion
) {
  return obtenerCampos(
    resultado.datosTarjetaCirculacion,
    etiquetasTarjeta,
  );
}
  return [];
}

function obtenerDatos(
  documento: DocumentoProcesado,
): DatosFormularioOCR {
  const resultado =
    documento.respuesta
      ?.resultado;

  if (!resultado) {
    return {};
  }

  if (
    resultado.tipo === "ine"
  ) {
    return normalizarINE(
      construirINE(
        documento.campos,
      ),
    );
  }

  if (
    resultado.tipo ===
    "tarjeta_circulacion"
  ) {
    return normalizarTarjetaCirculacion(
      construirTarjeta(
        documento.campos,
      ),
    );
  }

  return {};
}

export default function DocumentManager({
  onAplicarDatos,
}: DocumentManagerProps) {
  const [
    archivos,
    setArchivos,
  ] = useState<File[]>([]);

  const [
    documentos,
    setDocumentos,
  ] = useState<
    DocumentoProcesado[]
  >([]);

  const [
    cargando,
    setCargando,
  ] = useState(false);

  const [
    errorGeneral,
    setErrorGeneral,
  ] = useState("");

  function seleccionarArchivos(
    nuevos: File[],
  ) {
    setArchivos(nuevos);
    setDocumentos([]);
    setErrorGeneral("");
  }

  async function procesarArchivo(
    archivo: File,
    indice: number,
  ): Promise<DocumentoProcesado> {
    const formData =
      new FormData();

    formData.append(
      "archivo",
      archivo,
    );

    try {
      const response =
        await fetch(
          "/api/documentos",
          {
            method: "POST",
            body: formData,
          },
        );

      let data: RespuestaDocumentoAPI;

      try {
        data =
          (await response.json()) as RespuestaDocumentoAPI;
      } catch {
        throw new Error(
          "La API devolvió una respuesta inválida.",
        );
      }

      if (
        !response.ok ||
        !data.ok
      ) {
        throw new Error(
          data.detalle ??
            data.error ??
            "No fue posible procesar el documento.",
        );
      }

      if (!data.resultado) {
        throw new Error(
          "La API no devolvió el resultado del análisis.",
        );
      }

      return {
        id: crearId(
          archivo,
          indice,
        ),
        archivo,
        respuesta: data,
        campos:
          obtenerCamposRespuesta(
            data,
          ),
        aplicado: false,
        error: "",
      };
    } catch (error) {
      return {
        id: crearId(
          archivo,
          indice,
        ),
        archivo,
        respuesta: null,
        campos: [],
        aplicado: false,
        error:
          error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado.",
      };
    }
  }

  async function analizarDocumentos() {
    if (
      archivos.length === 0
    ) {
      setErrorGeneral(
        "Selecciona al menos un documento.",
      );
      return;
    }

    setCargando(true);
    setDocumentos([]);
    setErrorGeneral("");

    try {
      const resultados =
        await Promise.all(
          archivos.map(
            procesarArchivo,
          ),
        );

      setDocumentos(
        resultados,
      );

      if (
        resultados.every(
          (documento) =>
            Boolean(
              documento.error,
            ),
        )
      ) {
        setErrorGeneral(
          "No fue posible procesar ninguno de los documentos.",
        );
      }
    } finally {
      setCargando(false);
    }
  }

  function cambiarCampos(
    id: string,
    campos: CampoVistaPrevia[],
  ) {
    setDocumentos(
      (actuales) =>
        actuales.map(
          (documento) =>
            documento.id === id
              ? {
                  ...documento,
                  campos,
                  aplicado:
                    false,
                  error: "",
                }
              : documento,
        ),
    );
  }

  function marcarDocumento(
    id: string,
    cambios: Partial<DocumentoProcesado>,
  ) {
    setDocumentos(
      (actuales) =>
        actuales.map(
          (documento) =>
            documento.id === id
              ? {
                  ...documento,
                  ...cambios,
                }
              : documento,
        ),
    );
  }

  function aplicarDocumento(
    id: string,
  ) {
    const documento =
      documentos.find(
        (item) =>
          item.id === id,
      );

    if (!documento) {
      return;
    }

    const datos =
      obtenerDatos(
        documento,
      );

    if (
      Object.keys(datos)
        .length === 0
    ) {
      marcarDocumento(id, {
        error:
          "No se encontraron datos válidos para aplicar.",
        aplicado: false,
      });

      return;
    }

    onAplicarDatos(datos);

    marcarDocumento(id, {
      aplicado: true,
      error: "",
    });
  }

  function aplicarTodos() {
    const datos =
      documentos.reduce<DatosFormularioOCR>(
        (
          acumulado,
          documento,
        ) => ({
          ...acumulado,
          ...obtenerDatos(
            documento,
          ),
        }),
        {},
      );

    if (
      Object.keys(datos)
        .length === 0
    ) {
      setErrorGeneral(
        "No se encontraron datos válidos para aplicar.",
      );

      return;
    }

    onAplicarDatos(datos);

    setDocumentos(
      (actuales) =>
        actuales.map(
          (documento) => ({
            ...documento,
            aplicado:
              documento.campos
                .length > 0,
            error: "",
          }),
        ),
    );

    setErrorGeneral("");
  }

  const puedeAplicarTodos =
    documentos.some(
      (documento) =>
        documento.campos
          .length > 0 &&
        !documento.error,
    );

  return (
    <div className="space-y-5">
      <SelectorDocumento
        archivos={archivos}
        cargando={cargando}
        onSeleccionarArchivos={
          seleccionarArchivos
        }
        onAnalizar={
          analizarDocumentos
        }
      />

      {errorGeneral && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">
            No fue posible completar la operación
          </p>

          <p className="mt-1">
            {errorGeneral}
          </p>
        </div>
      )}

      {documentos.length > 0 && (
        <div className="space-y-5">
          {documentos.map(
            (documento) => (
              <DocumentCard
                key={
                  documento.id
                }
                documento={
                  documento
                }
                onCambiarCampos={
                  cambiarCampos
                }
                onAplicar={
                  aplicarDocumento
                }
              />
            ),
          )}

          {puedeAplicarTodos && (
            <button
              type="button"
              onClick={aplicarTodos}
              className="flex w-full items-center justify-center rounded-lg bg-[#071d36] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0b2b52]"
            >
              Aplicar todos los datos al formulario
            </button>
          )}
        </div>
      )}
    </div>
  );
}