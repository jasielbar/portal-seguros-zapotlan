"use client";

import { useState } from "react";

type TipoDocumento =
  | "tarjeta_circulacion"
  | "factura_vehiculo"
  | "poliza_seguro"
  | "constancia_fiscal"
  | "ine"
  | "documento_desconocido";

export type DatosFormularioOCR = {
  nombre?: string;
  apellidos?: string;
  curp?: string;
  fechaNacimiento?: string;
  sexo?: "MASCULINO" | "FEMENINO";

  direccion?: string;
  numeroExterior?: string;
  numeroInterior?: string;
  colonia?: string;
  codigoPostal?: string;
  municipio?: string;
  ciudad?: string;
  estado?: string;
};

type DatosINE = {
  nombre: string | null;
  apellidos: string | null;
  curp: string | null;
  fechaNacimiento: string | null;
  sexo: "MASCULINO" | "FEMENINO" | null;

  direccion: string | null;
  numeroExterior: string | null;
  numeroInterior: string | null;
  colonia: string | null;
  codigoPostal: string | null;
  municipio: string | null;
  ciudad: string | null;
  estado: string | null;
};

type ResultadoDocumento = {
  tipo: TipoDocumento;
  confianza: number;
  advertencias: string[];
  datosIne: DatosINE | null;
};

type RespuestaAPI = {
  ok?: boolean;
  nombre?: string;
  tipoMime?: string;
  tamaño?: number;
  mensaje?: string;
  error?: string;
  detalle?: string;
  resultado?: ResultadoDocumento;
};

type SubirDocumentoProps = {
  onAplicarDatos: (datos: DatosFormularioOCR) => void;
};

const nombresDocumentos: Record<TipoDocumento, string> = {
  tarjeta_circulacion: "Tarjeta de circulación",
  factura_vehiculo: "Factura de vehículo",
  poliza_seguro: "Póliza de seguro",
  constancia_fiscal: "Constancia de Situación Fiscal",
  ine: "Credencial INE",
  documento_desconocido: "Documento desconocido",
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

function limpiarDatosINE(datos: DatosINE): DatosFormularioOCR {
  const datosLimpios: DatosFormularioOCR = {};

  if (datos.nombre) {
    datosLimpios.nombre = datos.nombre;
  }

  if (datos.apellidos) {
    datosLimpios.apellidos = datos.apellidos;
  }

  if (datos.curp) {
    datosLimpios.curp = datos.curp;
  }

  if (datos.fechaNacimiento) {
    datosLimpios.fechaNacimiento = datos.fechaNacimiento;
  }

  if (datos.sexo) {
    datosLimpios.sexo = datos.sexo;
  }

  if (datos.direccion) {
    datosLimpios.direccion = datos.direccion;
  }

  if (datos.numeroExterior) {
    datosLimpios.numeroExterior = datos.numeroExterior;
  }

  if (datos.numeroInterior) {
    datosLimpios.numeroInterior = datos.numeroInterior;
  }

  if (datos.colonia) {
    datosLimpios.colonia = datos.colonia;
  }

  if (datos.codigoPostal) {
    datosLimpios.codigoPostal = datos.codigoPostal;
  }

  if (datos.municipio) {
    datosLimpios.municipio = datos.municipio;
  }

  if (datos.ciudad) {
    datosLimpios.ciudad = datos.ciudad;
  }

  if (datos.estado) {
    datosLimpios.estado = datos.estado;
  }

  return datosLimpios;
}

export default function SubirDocumento({
  onAplicarDatos,
}: SubirDocumentoProps) {
  const [archivo, setArchivo] = useState<File | null>(null);

  const [respuesta, setRespuesta] =
    useState<RespuestaAPI | null>(null);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [datosAplicados, setDatosAplicados] = useState(false);

  async function subirArchivo() {
    if (!archivo) {
      setError("Selecciona un documento antes de continuar.");
      return;
    }

    setCargando(true);
    setRespuesta(null);
    setError("");
    setDatosAplicados(false);

    const formData = new FormData();
    formData.append("archivo", archivo);

    try {
      const response = await fetch("/api/documentos", {
        method: "POST",
        body: formData,
      });

      const data: RespuestaAPI = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detalle ||
            data.error ||
            "No fue posible procesar el documento.",
        );
      }

      setRespuesta(data);
    } catch (errorDesconocido) {
      const mensaje =
        errorDesconocido instanceof Error
          ? errorDesconocido.message
          : "Ocurrió un error inesperado.";

      setError(mensaje);
    } finally {
      setCargando(false);
    }
  }

  function aplicarDatos() {
    const datosIne = respuesta?.resultado?.datosIne;

    if (!datosIne) {
      setError(
        "Este documento no contiene datos de una credencial INE aplicables al formulario.",
      );
      return;
    }

    const datosLimpios = limpiarDatosINE(datosIne);

    if (Object.keys(datosLimpios).length === 0) {
      setError(
        "No se encontraron datos suficientemente legibles para aplicar.",
      );
      return;
    }

    onAplicarDatos(datosLimpios);
    setDatosAplicados(true);
    setError("");
  }

  const datosIne = respuesta?.resultado?.datosIne;

  const camposIneVisibles = datosIne
    ? (
        Object.entries(datosIne) as [
          keyof DatosINE,
          DatosINE[keyof DatosINE],
        ][]
      ).filter(([, valor]) => valor !== null && valor !== "")
    : [];

  return (
    <section className="rounded-xl border border-gray-300 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-[#071d36]">
        Asistente inteligente de captura
      </h2>

      <p className="mb-5 text-sm text-gray-600">
        Sube un documento para identificarlo y extraer automáticamente
        la información disponible.
      </p>

      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={(event) => {
          const archivoSeleccionado =
            event.target.files?.[0] ?? null;

          setArchivo(archivoSeleccionado);
          setRespuesta(null);
          setError("");
          setDatosAplicados(false);
        }}
        className="block w-full rounded-lg border border-gray-300 p-3 text-sm"
      />

      {archivo && (
        <div className="mt-4 rounded-lg bg-gray-50 p-3 text-sm">
          <p>
            <strong>Archivo seleccionado:</strong> {archivo.name}
          </p>

          <p>
            <strong>Tamaño:</strong>{" "}
            {(archivo.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={subirArchivo}
        disabled={!archivo || cargando}
        className="mt-4 rounded-lg bg-[#071d36] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {cargando
          ? "Analizando documento..."
          : "Analizar documento"}
      </button>

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">
            No fue posible completar la operación
          </p>

          <p className="mt-1">{error}</p>
        </div>
      )}

      {respuesta?.resultado && (
        <div className="mt-5 rounded-lg border border-green-300 bg-green-50 p-4">
          <p className="font-semibold text-green-800">
            Documento identificado
          </p>

          <div className="mt-3 space-y-2 text-sm text-green-950">
            <p>
              <strong>Tipo:</strong>{" "}
              {nombresDocumentos[respuesta.resultado.tipo]}
            </p>

            <p>
              <strong>Confianza:</strong>{" "}
              {Math.round(respuesta.resultado.confianza * 100)}%
            </p>

            <p>
              <strong>Archivo:</strong> {respuesta.nombre}
            </p>
          </div>

          {respuesta.resultado.advertencias.length > 0 && (
            <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              <p className="font-semibold">Advertencias</p>

              <ul className="mt-2 list-disc space-y-1 pl-5">
                {respuesta.resultado.advertencias.map(
                  (advertencia, indice) => (
                    <li key={`${advertencia}-${indice}`}>
                      {advertencia}
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}

          {datosIne && camposIneVisibles.length > 0 && (
            <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
              <h3 className="font-semibold text-[#071d36]">
                Información extraída
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {camposIneVisibles.map(([campo, valor]) => (
                  <div
                    key={campo}
                    className="rounded-lg border border-gray-200 bg-gray-50 p-3"
                  >
                    <p className="text-xs font-semibold uppercase text-gray-500">
                      {etiquetasDatosINE[campo]}
                    </p>

                    <p className="mt-1 break-words text-sm font-medium text-gray-900">
                      {valor}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={aplicarDatos}
                disabled={datosAplicados}
                className="mt-5 rounded-lg bg-[#071d36] px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {datosAplicados
                  ? "Datos aplicados al formulario"
                  : "Aplicar datos al formulario"}
              </button>
            </div>
          )}

          {respuesta.resultado.tipo !== "ine" && (
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
              El documento fue identificado correctamente, pero en esta
              primera versión solo está habilitada la extracción de datos
              de credenciales INE.
            </div>
          )}
        </div>
      )}
    </section>
  );
}