import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";

import { openai } from "@/lib/openai";

export const runtime = "nodejs";

const MAXIMO_ARCHIVO = 10 * 1024 * 1024;

const TIPOS_PERMITIDOS = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;

const DatosINE = z.object({
  nombre: z.string().nullable(),
  apellidos: z.string().nullable(),
  curp: z.string().nullable(),
  fechaNacimiento: z.string().nullable(),
  sexo: z.enum(["MASCULINO", "FEMENINO"]).nullable(),

  direccion: z.string().nullable(),
  numeroExterior: z.string().nullable(),
  numeroInterior: z.string().nullable(),
  colonia: z.string().nullable(),
  codigoPostal: z.string().nullable(),
  municipio: z.string().nullable(),
  ciudad: z.string().nullable(),
  estado: z.string().nullable(),
});

const ResultadoDocumento = z.object({
  tipo: z.enum([
    "tarjeta_circulacion",
    "factura_vehiculo",
    "poliza_seguro",
    "constancia_fiscal",
    "ine",
    "documento_desconocido",
  ]),

  confianza: z.number().min(0).max(1),

  advertencias: z.array(z.string()),

  datosIne: DatosINE.nullable(),
});

const instrucciones = `
Analiza cuidadosamente el documento proporcionado.

Debes realizar dos tareas:

1. Identificar el tipo de documento.
2. Si es una credencial INE o IFE, extraer sus datos.

TIPOS DE DOCUMENTO PERMITIDOS:

- tarjeta_circulacion
- factura_vehiculo
- poliza_seguro
- constancia_fiscal
- ine
- documento_desconocido

CRITERIOS DE IDENTIFICACIÓN:

- tarjeta_circulacion:
  Tarjeta o documento oficial que contiene datos de circulación de un vehículo.

- factura_vehiculo:
  Factura, carta factura o comprobante de adquisición de un vehículo.

- poliza_seguro:
  Póliza, carátula o documento contractual de un seguro.

- constancia_fiscal:
  Constancia de Situación Fiscal emitida por el SAT.

- ine:
  Credencial para votar expedida por el INE o IFE.

- documento_desconocido:
  Cualquier otro documento o archivo que no sea legible.

REGLAS PARA EXTRAER DATOS DE UNA INE:

- "nombre" debe contener únicamente el nombre o nombres de la persona.
- "apellidos" debe contener los apellidos paterno y materno.
- "curp" debe copiarse exactamente como aparece.
- "fechaNacimiento" debe devolverse en formato YYYY-MM-DD.
- "sexo" debe ser MASCULINO o FEMENINO.
- "direccion" debe contener únicamente el nombre de la calle.
- "numeroExterior" debe contener únicamente el número exterior.
- "numeroInterior" debe contener únicamente el número interior.
- "colonia" debe contener la colonia o localidad indicada en el domicilio.
- "codigoPostal" debe contener exactamente cinco dígitos.
- "municipio" debe contener el municipio o alcaldía.
- "ciudad" debe contener la ciudad o localidad cuando sea posible identificarla.
- "estado" debe contener la entidad federativa.

REGLAS GENERALES:

- No inventes información.
- No completes datos por conocimiento general.
- No deduzcas datos que no sean visibles.
- Si un campo no aparece o no puede leerse, devuelve null.
- Conserva los nombres propios, CURP y domicilio tal como aparecen,
  pero utiliza mayúsculas.
- Si el documento no es una INE o IFE, devuelve datosIne como null.
- La confianza debe ser un número entre 0 y 1.
- Si la imagen está borrosa, girada, incompleta, cortada, tiene reflejos
  o presenta baja resolución, descríbelo en advertencias.
`;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const archivo = formData.get("archivo");

    if (!(archivo instanceof File)) {
      return NextResponse.json(
        {
          ok: false,
          error: "No se recibió ningún archivo.",
        },
        { status: 400 },
      );
    }

    if (
      !TIPOS_PERMITIDOS.includes(
        archivo.type as (typeof TIPOS_PERMITIDOS)[number],
      )
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Solo se permiten archivos PDF, JPG y PNG.",
        },
        { status: 400 },
      );
    }

    if (archivo.size > MAXIMO_ARCHIVO) {
      return NextResponse.json(
        {
          ok: false,
          error: "El archivo no puede superar los 10 MB.",
        },
        { status: 400 },
      );
    }

    const bytes = await archivo.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    let resultado;

    if (archivo.type === "application/pdf") {
      const respuesta = await openai.responses.parse({
        model: "gpt-5.6-luna",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: instrucciones,
              },
              {
                type: "input_file",
                filename: archivo.name,
                file_data: `data:application/pdf;base64,${base64}`,
              },
            ],
          },
        ],
        text: {
          format: zodTextFormat(
            ResultadoDocumento,
            "resultado_documento",
          ),
        },
      });

      resultado = respuesta.output_parsed;
    } else {
      const respuesta = await openai.responses.parse({
        model: "gpt-5.6-luna",
        input: [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: instrucciones,
              },
              {
                type: "input_image",
                image_url: `data:${archivo.type};base64,${base64}`,
                detail: "high",
              },
            ],
          },
        ],
        text: {
          format: zodTextFormat(
            ResultadoDocumento,
            "resultado_documento",
          ),
        },
      });

      resultado = respuesta.output_parsed;
    }

    if (!resultado) {
      return NextResponse.json(
        {
          ok: false,
          error: "OpenAI no devolvió un resultado estructurado.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      nombre: archivo.name,
      tipoMime: archivo.type,
      tamaño: archivo.size,
      mensaje: "Documento analizado correctamente.",
      resultado,
    });
  } catch (error) {
    console.error("Error al analizar documento:", error);

    const mensaje =
      error instanceof Error
        ? error.message
        : "Ocurrió un error desconocido.";

    return NextResponse.json(
      {
        ok: false,
        error: "No fue posible analizar el documento.",
        detalle:
          process.env.NODE_ENV === "development"
            ? mensaje
            : undefined,
      },
      { status: 500 },
    );
  }
}