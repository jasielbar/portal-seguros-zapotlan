import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";

import { openai } from "@/lib/openai";
import { datosTarjetaCirculacionSchema } from "@/lib/documentos/esquemas/tarjetaCirculacion";
import { promptTarjetaCirculacion } from "@/lib/documentos/prompts/tarjetaCirculacion";

export const runtime = "nodejs";

const LIMITE_MB = 20;
const MAXIMO_ARCHIVO = LIMITE_MB * 1024 * 1024;

const TIPOS_PERMITIDOS = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/heic",
  "image/heif",
] as const;

/**
 * Datos que pueden extraerse de una credencial INE o IFE.
 */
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

/**
 * Resultado estructurado completo del análisis documental.
 *
 * Solamente uno de los bloques de datos debe contener información:
 *
 * - datosIne, cuando el documento sea una INE o IFE.
 * - datosTarjetaCirculacion, cuando sea una tarjeta de circulación.
 *
 * Para cualquier otro documento, ambos deben devolverse como null.
 */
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

  datosTarjetaCirculacion:
    datosTarjetaCirculacionSchema.nullable(),
});

const instruccionesGenerales = `
Analiza cuidadosamente el documento proporcionado.

Debes realizar las siguientes tareas:

1. Identificar el tipo de documento.
2. Extraer los datos correspondientes al tipo de documento detectado.
3. Informar cualquier problema de legibilidad mediante advertencias.

TIPOS DE DOCUMENTO PERMITIDOS:

- tarjeta_circulacion
- factura_vehiculo
- poliza_seguro
- constancia_fiscal
- ine
- documento_desconocido

CRITERIOS DE IDENTIFICACIÓN:

- tarjeta_circulacion:
  Tarjeta o documento oficial expedido por una autoridad que contiene
  datos administrativos de circulación de un vehículo.

- factura_vehiculo:
  Factura, carta factura o comprobante de adquisición de un vehículo.

- poliza_seguro:
  Póliza, carátula o documento contractual de un seguro.

- constancia_fiscal:
  Constancia de Situación Fiscal emitida por el SAT.

- ine:
  Credencial para votar expedida por el INE o IFE.

- documento_desconocido:
  Cualquier documento que no corresponda a los tipos anteriores,
  o cualquier archivo cuyo contenido no sea suficientemente legible.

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

REGLAS GENERALES DE EXTRACCIÓN:

- No inventes información.
- No completes datos mediante conocimiento general.
- No deduzcas datos que no sean visibles.
- Si un campo no aparece o no puede leerse, devuelve null.
- Conserva nombres propios, CURP, domicilios e identificadores tal como aparecen,
  pero utiliza mayúsculas cuando corresponda.
- La confianza debe ser un número entre 0 y 1.
- La confianza representa qué tan seguro estás de la clasificación
  y de la información extraída.
- Si la imagen está borrosa, girada, incompleta, cortada, tiene reflejos,
  sombras, baja resolución o texto ilegible, descríbelo en advertencias.

REGLAS PARA LOS BLOQUES DE DATOS:

- Si el documento es una INE o IFE:
  - devuelve los datos extraídos en "datosIne";
  - devuelve "datosTarjetaCirculacion" como null.

- Si el documento es una tarjeta de circulación:
  - devuelve los datos extraídos en "datosTarjetaCirculacion";
  - devuelve "datosIne" como null.

- Si el documento es factura_vehiculo, poliza_seguro,
  constancia_fiscal o documento_desconocido:
  - devuelve "datosIne" como null;
  - devuelve "datosTarjetaCirculacion" como null.

- Nunca coloques datos de una tarjeta de circulación dentro de "datosIne".
- Nunca coloques datos personales de una INE dentro de
  "datosTarjetaCirculacion".
`;

const instrucciones = `
${instruccionesGenerales}

INSTRUCCIONES ESPECIALIZADAS PARA TARJETA DE CIRCULACIÓN:

${promptTarjetaCirculacion}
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
      error: `El archivo no puede superar los ${LIMITE_MB} MB.`,
    },
    { status: 400 },
  );
}

    const bytes = await archivo.arrayBuffer();
    const base64 = Buffer.from(bytes).toString("base64");

    let resultado: z.infer<typeof ResultadoDocumento> | null;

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