"use client";

import { useEffect, useMemo, useState } from "react";

import { normalizarTarjetaCirculacion } from "@/lib/documentos/normalizadores/tarjetaCirculacion";

import BotonAplicar from "./BotonAplicar";
import ResultadoDocumento from "./ResultadoDocumento";
import SelectorDocumento from "./SelectorDocumento";
import VistaPreviaEditable from "./VistaPreviaEditable";

import type {
  CampoOCR,
  CampoVistaPrevia,
  DatosFormularioOCR,
  DatosINE,
  DatosTarjetaCirculacion,
  RespuestaDocumentoAPI,
} from "./tipos";

type AsistenteDocumentalProps = {
  onAplicarDatos: (datos: DatosFormularioOCR) => void;
};

const etiquetasDatosINE: Record<keyof DatosINE, string> = {
  nombre: "Nombre",
  apellidos: "Apellidos",
  curp: "CURP",
  fechaNacimiento: "Fecha de nacimiento",
  sexo: "Sexo",
  direccion: "Calle",
  numeroExterior: "Número exterior",
  numeroInterior: "Número interior",
  colonia: "Colonia",
  codigoPostal: "Código postal",
  municipio: "Municipio",
  ciudad: "Ciudad",
  estado: "Estado",
};

const etiquetasTarjetaCirculacion: Record<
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

function crearCampoOCR<T = string>(
  valor: T | null,
  confianza = 100,
  observaciones: string | null = null,
): CampoOCR<T> {
  return {
    valor,
    confianza,
    observaciones,
  };
}

function obtenerCamposINE(
  datos: DatosINE,
): CampoVistaPrevia[] {
  const entradas = Object.entries(datos) as Array<
    [keyof DatosINE, CampoOCR<unknown>]
  >;

  return entradas
    .filter(([, dato]) => {
      return (
        dato !== null &&
        dato !== undefined &&
        dato.valor !== null &&
        dato.valor !== undefined &&
        dato.valor !== ""
      );
    })
    .map(([campo, dato]) => {
      return {
        campo,
        etiqueta: etiquetasDatosINE[campo],
        valor: String(dato.valor ?? ""),
        confianza: dato.confianza ?? 0,
        observaciones: dato.observaciones ?? null,
      };
    });
}

function obtenerCamposTarjetaCirculacion(
  datos: DatosTarjetaCirculacion,
): CampoVistaPrevia[] {
  const entradas = Object.entries(datos) as Array<
    [
      keyof DatosTarjetaCirculacion,
      CampoOCR<unknown>,
    ]
  >;

  return entradas
    .filter(([, dato]) => {
      return (
        dato !== null &&
        dato !== undefined &&
        dato.valor !== null &&
        dato.valor !== undefined &&
        dato.valor !== ""
      );
    })
    .map(([campo, dato]) => {
      return {
        campo,
        etiqueta:
          etiquetasTarjetaCirculacion[campo],
        valor: String(dato.valor ?? ""),
        confianza: dato.confianza ?? 0,
        observaciones: dato.observaciones ?? null,
      };
    });
}

function convertirCamposAObjeto(
  campos: CampoVistaPrevia[],
): Record<string, CampoVistaPrevia> {
  return campos.reduce<
    Record<string, CampoVistaPrevia>
  >((resultado, campo) => {
    resultado[campo.campo] = campo;
    return resultado;
  }, {});
}

function obtenerCampoEditado(
  campos: Record<string, CampoVistaPrevia>,
  nombreCampo: string,
): CampoOCR<string> {
  const campo = campos[nombreCampo];

  if (!campo) {
    return crearCampoOCR<string>(null, 0, null);
  }

  const valorLimpio = campo.valor.trim();

  return crearCampoOCR(
    valorLimpio || null,
    campo.confianza,
    campo.observaciones,
  );
}
function construirDatosINEEditados(
  campos: CampoVistaPrevia[],
): DatosINE {
  const valores = convertirCamposAObjeto(campos);

  const sexoTexto = valores.sexo?.valor
    ? valores.sexo.valor.trim().toUpperCase()
    : null;

  const sexoNormalizado =
    sexoTexto === "MASCULINO" ||
    sexoTexto === "FEMENINO"
      ? sexoTexto
      : null;

  return {
    nombre: obtenerCampoEditado(
      valores,
      "nombre",
    ),

    apellidos: obtenerCampoEditado(
      valores,
      "apellidos",
    ),

    curp: obtenerCampoEditado(
      valores,
      "curp",
    ),

    fechaNacimiento:
      obtenerCampoEditado(
        valores,
        "fechaNacimiento",
      ),

    sexo: crearCampoOCR(
      sexoNormalizado,
      valores.sexo?.confianza ?? 0,
      valores.sexo?.observaciones ?? null,
    ),

    direccion: obtenerCampoEditado(
      valores,
      "direccion",
    ),

    numeroExterior:
      obtenerCampoEditado(
        valores,
        "numeroExterior",
      ),

    numeroInterior:
      obtenerCampoEditado(
        valores,
        "numeroInterior",
      ),

    colonia: obtenerCampoEditado(
      valores,
      "colonia",
    ),

    codigoPostal:
      obtenerCampoEditado(
        valores,
        "codigoPostal",
      ),

    municipio:
      obtenerCampoEditado(
        valores,
        "municipio",
      ),

    ciudad: obtenerCampoEditado(
      valores,
      "ciudad",
    ),

    estado: obtenerCampoEditado(
      valores,
      "estado",
    ),
  };
}

function construirDatosTarjetaEditados(
  campos: CampoVistaPrevia[],
): DatosTarjetaCirculacion {
  const valores =
    convertirCamposAObjeto(campos);

  return {
    vin: obtenerCampoEditado(
      valores,
      "vin",
    ),

    marca: obtenerCampoEditado(
      valores,
      "marca",
    ),

    modelo: obtenerCampoEditado(
      valores,
      "modelo",
    ),

    placas: obtenerCampoEditado(
      valores,
      "placas",
    ),

    motor: obtenerCampoEditado(
      valores,
      "motor",
    ),

    procedencia:
      obtenerCampoEditado(
        valores,
        "procedencia",
      ),
  };
}

function normalizarDatosINE(
  datos: DatosINE,
): DatosFormularioOCR {
  const resultado: DatosFormularioOCR =
    {};

  if (datos.nombre.valor) {
    resultado.nombre =
      datos.nombre.valor
        .trim()
        .toUpperCase();
  }

  if (datos.apellidos.valor) {
    resultado.apellidos =
      datos.apellidos.valor
        .trim()
        .toUpperCase();
  }

  if (datos.curp.valor) {
    resultado.curp =
      datos.curp.valor
        .replace(/\s/g, "")
        .toUpperCase();
  }

  if (datos.fechaNacimiento.valor) {
    resultado.fechaNacimiento =
      datos.fechaNacimiento.valor.trim();
  }

  if (datos.sexo.valor) {
    resultado.sexo =
      datos.sexo.valor;
  }

  if (datos.direccion.valor) {
    resultado.direccion =
      datos.direccion.valor
        .trim()
        .toUpperCase();
  }

  if (datos.numeroExterior.valor) {
    resultado.numeroExterior =
      datos.numeroExterior.valor
        .trim()
        .toUpperCase();
  }

  if (datos.numeroInterior.valor) {
    resultado.numeroInterior =
      datos.numeroInterior.valor
        .trim()
        .toUpperCase();
  }

  if (datos.colonia.valor) {
    resultado.colonia =
      datos.colonia.valor
        .trim()
        .toUpperCase();
  }

  if (datos.codigoPostal.valor) {
    resultado.codigoPostal =
      datos.codigoPostal.valor
        .replace(/\D/g, "")
        .slice(0, 5);
  }

  if (datos.municipio.valor) {
    resultado.municipio =
      datos.municipio.valor
        .trim()
        .toUpperCase();
  }

  if (datos.ciudad.valor) {
    resultado.ciudad =
      datos.ciudad.valor
        .trim()
        .toUpperCase();
  }

  if (datos.estado.valor) {
    resultado.estado =
      datos.estado.valor
        .trim()
        .toUpperCase();
  }

  return resultado;
}

export default function AsistenteDocumental({
  onAplicarDatos,
}: AsistenteDocumentalProps) {
  const [archivo, setArchivo] =
    useState<File | null>(null);

  const [respuesta, setRespuesta] =
    useState<RespuestaDocumentoAPI | null>(
      null,
    );

  const [cargando, setCargando] =
    useState(false);

  const [error, setError] =
    useState("");

  const [
    datosAplicados,
    setDatosAplicados,
  ] = useState(false);

  const [
    camposEditados,
    setCamposEditados,
  ] = useState<CampoVistaPrevia[]>(
    [],
  );

  const datosINE =
    respuesta?.resultado?.tipo ===
    "ine"
      ? respuesta.resultado.datosIne
      : null;

  const datosTarjetaCirculacion =
    respuesta?.resultado?.tipo ===
    "tarjeta_circulacion"
      ? respuesta.resultado
          .datosTarjetaCirculacion
      : null;

  const camposINE =
    useMemo<CampoVistaPrevia[]>(() => {
      if (!datosINE) {
        return [];
      }

      return obtenerCamposINE(
        datosINE,
      );
    }, [datosINE]);

  const camposTarjeta =
    useMemo<CampoVistaPrevia[]>(() => {
      if (!datosTarjetaCirculacion) {
        return [];
      }

      return obtenerCamposTarjetaCirculacion(
        datosTarjetaCirculacion,
      );
    }, [datosTarjetaCirculacion]);
      useEffect(() => {
    if (datosINE) {
      setCamposEditados(camposINE);
      return;
    }

    if (datosTarjetaCirculacion) {
      setCamposEditados(camposTarjeta);
      return;
    }

    setCamposEditados([]);
  }, [
    datosINE,
    datosTarjetaCirculacion,
    camposINE,
    camposTarjeta,
  ]);

  function seleccionarArchivo(
    archivoSeleccionado: File | null,
  ) {
    setArchivo(archivoSeleccionado);
    setRespuesta(null);
    setCamposEditados([]);
    setError("");
    setDatosAplicados(false);
  }

  async function analizarDocumento() {
    if (!archivo) {
      setError(
        "Selecciona un documento antes de continuar.",
      );
      return;
    }

    setCargando(true);
    setRespuesta(null);
    setCamposEditados([]);
    setError("");
    setDatosAplicados(false);

    const formData = new FormData();
    formData.append("archivo", archivo);

    try {
      const response = await fetch(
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

      if (!response.ok || !data.ok) {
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

      setRespuesta(data);
    } catch (err) {
      const mensaje =
        err instanceof Error
          ? err.message
          : "Ocurrió un error inesperado.";

      setError(mensaje);
    } finally {
      setCargando(false);
    }
  }

  function cambiarCampos(
    nuevosCampos: CampoVistaPrevia[],
  ) {
    setCamposEditados(nuevosCampos);
    setDatosAplicados(false);
    setError("");
  }

  function aplicarDatos() {
    if (camposEditados.length === 0) {
      setError(
        "No hay información disponible para aplicar.",
      );
      return;
    }

    let datosNormalizados: DatosFormularioOCR =
      {};

    if (datosINE) {
      const datosEditados =
        construirDatosINEEditados(
          camposEditados,
        );

      datosNormalizados =
        normalizarDatosINE(
          datosEditados,
        );
    } else if (
      datosTarjetaCirculacion
    ) {
      const datosEditados =
        construirDatosTarjetaEditados(
          camposEditados,
        );

      datosNormalizados =
        normalizarTarjetaCirculacion(
          datosEditados,
        );
    } else {
      setError(
        "El tipo de documento todavía no permite aplicar datos al formulario.",
      );
      return;
    }

    if (
      Object.keys(datosNormalizados)
        .length === 0
    ) {
      setError(
        "No se encontraron datos válidos para aplicar.",
      );
      return;
    }

    onAplicarDatos(datosNormalizados);

    setDatosAplicados(true);
    setError("");
  }

  const documentoCompatible =
    Boolean(datosINE) ||
    Boolean(
      datosTarjetaCirculacion,
    );

  const procedenciaDetectada =
    datosTarjetaCirculacion
      ?.procedencia?.valor ?? null;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-[#071d36]">
          Asistente inteligente de captura
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          Sube un documento para
          identificarlo y extraer
          automáticamente la
          información disponible.
        </p>
      </div>

      <SelectorDocumento
        archivo={archivo}
        cargando={cargando}
        onSeleccionarArchivo={
          seleccionarArchivo
        }
        onAnalizar={
          analizarDocumento
        }
      />

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p className="font-semibold">
            No fue posible completar
            la operación
          </p>

          <p className="mt-1">
            {error}
          </p>
        </div>
      )}

      {respuesta?.resultado && (
        <div className="mt-5 space-y-5">
          <ResultadoDocumento
            resultado={
              respuesta.resultado
            }
            nombreArchivo={
              respuesta.nombre
            }
          />
                    {datosINE && (
            <>
              <VistaPreviaEditable
                titulo="Información extraída de la INE"
                campos={camposEditados}
                onCambiar={cambiarCampos}
              />

              <BotonAplicar
                aplicado={datosAplicados}
                deshabilitado={
                  camposEditados.length === 0
                }
                cargando={false}
                onAplicar={aplicarDatos}
              />
            </>
          )}

          {datosTarjetaCirculacion && (
            <>
              <VistaPreviaEditable
                titulo="Información extraída de la tarjeta de circulación"
                campos={camposEditados}
                onCambiar={cambiarCampos}
              />

              <BotonAplicar
                aplicado={datosAplicados}
                deshabilitado={
                  camposEditados.length === 0
                }
                cargando={false}
                onAplicar={aplicarDatos}
              />

              {procedenciaDetectada && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                  <p className="font-semibold">
                    Procedencia detectada
                  </p>

                  <p className="mt-1">
                    {procedenciaDetectada}
                  </p>

                  <p className="mt-2 text-xs leading-5">
                    Este dato puede revisarse y editarse,
                    pero todavía no se aplicará al
                    formulario porque el campo de
                    procedencia aún no existe en la
                    sección del vehículo.
                  </p>
                </div>
              )}
            </>
          )}

          {!documentoCompatible && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
              El documento fue identificado,
              pero todavía no está habilitada
              la extracción y aplicación de
              datos para este tipo de archivo.
            </div>
          )}
        </div>
      )}
          </section>
  );
}