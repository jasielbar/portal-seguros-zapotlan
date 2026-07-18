"use client";

import { useMemo, useState } from "react";

import BotonAplicar from "./BotonAplicar";
import ResultadoDocumento from "./ResultadoDocumento";
import SelectorDocumento from "./SelectorDocumento";
import VistaPreviaDatos from "./VistaPreviaDatos";

import type {
  CampoVistaPrevia,
  DatosFormularioOCR,
  DatosINE,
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

function obtenerCamposINE(
  datos: DatosINE,
): CampoVistaPrevia[] {
  return (
    Object.entries(datos) as [
      keyof DatosINE,
      DatosINE[keyof DatosINE],
    ][]
  )
    .filter(
      ([, valor]) =>
        valor !== null &&
        valor !== undefined &&
        valor !== "",
    )
    .map(([campo, valor]) => ({
      campo,
      etiqueta: etiquetasDatosINE[campo],
      valor: String(valor),
    }));
}

function normalizarDatosINE(
  datos: DatosINE,
): DatosFormularioOCR {
  const resultado: DatosFormularioOCR = {};

  if (datos.nombre) {
    resultado.nombre = datos.nombre.trim().toUpperCase();
  }

  if (datos.apellidos) {
    resultado.apellidos = datos.apellidos
      .trim()
      .toUpperCase();
  }

  if (datos.curp) {
    resultado.curp = datos.curp
      .replace(/\s/g, "")
      .toUpperCase();
  }

  if (datos.fechaNacimiento) {
    resultado.fechaNacimiento = datos.fechaNacimiento;
  }

  if (datos.sexo) {
    resultado.sexo = datos.sexo;
  }

  if (datos.direccion) {
    resultado.direccion = datos.direccion
      .trim()
      .toUpperCase();
  }

  if (datos.numeroExterior) {
    resultado.numeroExterior =
      datos.numeroExterior.trim().toUpperCase();
  }

  if (datos.numeroInterior) {
    resultado.numeroInterior =
      datos.numeroInterior.trim().toUpperCase();
  }

  if (datos.colonia) {
    resultado.colonia = datos.colonia
      .trim()
      .toUpperCase();
  }

  if (datos.codigoPostal) {
    resultado.codigoPostal = datos.codigoPostal
      .replace(/\D/g, "")
      .slice(0, 5);
  }

  if (datos.municipio) {
    resultado.municipio = datos.municipio
      .trim()
      .toUpperCase();
  }

  if (datos.ciudad) {
    resultado.ciudad = datos.ciudad
      .trim()
      .toUpperCase();
  }

  if (datos.estado) {
    resultado.estado = datos.estado
      .trim()
      .toUpperCase();
  }

  return resultado;
}

export default function AsistenteDocumental({
  onAplicarDatos,
}: AsistenteDocumentalProps) {
  const [archivo, setArchivo] = useState<File | null>(null);

  const [respuesta, setRespuesta] =
    useState<RespuestaDocumentoAPI | null>(null);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [datosAplicados, setDatosAplicados] = useState(false);

  const datosIne =
    respuesta?.resultado?.tipo === "ine"
      ? respuesta.resultado.datosIne
      : null;

  const camposVistaPrevia = useMemo(() => {
    if (!datosIne) {
      return [];
    }

    return obtenerCamposINE(datosIne);
  }, [datosIne]);

  function seleccionarArchivo(
    archivoSeleccionado: File | null,
  ) {
    setArchivo(archivoSeleccionado);
    setRespuesta(null);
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
    setError("");
    setDatosAplicados(false);

    const formData = new FormData();
    formData.append("archivo", archivo);

    try {
      const response = await fetch("/api/documentos", {
        method: "POST",
        body: formData,
      });

      const data: RespuestaDocumentoAPI =
        await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data.detalle ||
            data.error ||
            "No fue posible procesar el documento.",
        );
      }

      if (!data.resultado) {
        throw new Error(
          "La API no devolvió el resultado del análisis.",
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
    if (!datosIne) {
      setError(
        "El documento analizado todavía no cuenta con datos aplicables al formulario.",
      );
      return;
    }

    const datosNormalizados =
      normalizarDatosINE(datosIne);

    if (Object.keys(datosNormalizados).length === 0) {
      setError(
        "No se encontraron datos suficientemente legibles para aplicar.",
      );
      return;
    }

    onAplicarDatos(datosNormalizados);
    setDatosAplicados(true);
    setError("");
  }

  return (
    <section className="rounded-xl border border-gray-300 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-[#071d36]">
        Asistente inteligente de captura
      </h2>

      <p className="mb-5 text-sm text-gray-600">
        Sube un documento para identificarlo y extraer
        automáticamente la información disponible.
      </p>

      <SelectorDocumento
        archivo={archivo}
        cargando={cargando}
        onSeleccionarArchivo={seleccionarArchivo}
        onAnalizar={analizarDocumento}
      />

      {error && (
        <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          <p className="font-semibold">
            No fue posible completar la operación
          </p>

          <p className="mt-1">{error}</p>
        </div>
      )}

      {respuesta?.resultado && (
        <div className="mt-5 space-y-4">
          <ResultadoDocumento
            resultado={respuesta.resultado}
            nombreArchivo={respuesta.nombre}
          />

          {datosIne && (
            <>
              <VistaPreviaDatos
                titulo="Información extraída de la INE"
                campos={camposVistaPrevia}
              />

              <BotonAplicar
                aplicado={datosAplicados}
                deshabilitado={
                  camposVistaPrevia.length === 0
                }
                onAplicar={aplicarDatos}
              />
            </>
          )}

          {respuesta.resultado.tipo !== "ine" && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
              El documento fue identificado correctamente,
              pero todavía no está habilitada la extracción de
              datos para este tipo de documento.
            </div>
          )}
        </div>
      )}
    </section>
  );
}