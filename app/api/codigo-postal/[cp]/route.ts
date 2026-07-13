import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Colonia = {
  nombre: string;
  tipo: string;
};

type DatosCodigoPostal = {
  codigoPostal: string;
  pais: string;
  estado: string;
  municipio: string;
  ciudad: string;
  colonias: Colonia[];
};

type Catalogo = Record<string, DatosCodigoPostal>;

async function cargarCatalogo(): Promise<Catalogo> {
  const ruta = path.join(
    process.cwd(),
    "data",
    "codigos-postales.json",
  );

  const contenido = await readFile(ruta, "utf8");

  return JSON.parse(contenido) as Catalogo;
}

export async function GET(
  _request: Request,
  context: { params: any }
) {
  // 1. Resolvemos los parámetros de la ruta de forma segura
  const params = await context.params;
  const cp = params?.cp || "";

  // 2. Limpiamos el texto para asegurar los 5 dígitos
  const codigoPostal = cp
    .replace(/\D/g, "")
    .slice(0, 5);

  if (codigoPostal.length !== 5) {
    return NextResponse.json(
      {
        error: "El código postal debe contener cinco dígitos.",
      },
      {
        status: 400,
      },
    );
  }

  // 3. Buscamos en el catálogo local con tipado explícito
  const catalogo: Catalogo = await cargarCatalogo();
  const resultado = catalogo[codigoPostal];

  if (!resultado) {
    return NextResponse.json(
      {
        error: "Código postal no encontrado.",
      },
      {
        status: 404,
      },
    );
  }

  // 4. Retornamos la respuesta forzando al navegador a leer en UTF-8
  return new NextResponse(JSON.stringify(resultado), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}