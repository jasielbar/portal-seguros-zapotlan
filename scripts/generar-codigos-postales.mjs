import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { XMLParser } from "fast-xml-parser";

const rutaXML = path.join(process.cwd(), "data", "codigos-postales.xml");
const rutaJSON = path.join(process.cwd(), "data", "codigos-postales.json");

// Diccionario de correcciones forzadas para limpiar el texto de raíz
const CORRECCIONES = {
  "GuzmÃ¡n": "Guzmán",
  "MÃ©xico": "México",
  "Ã¡": "á",
  "Ã©": "é",
  "Ã­": "í",
  "Ã³": "ó",
  "Ãº": "ú",
  "Ã±": "ñ",
  "Ã": "Á",
  "Ã‰": "É",
  "Ã": "Í",
  "Ã“": "Ó",
  "Ãš": "Ú",
  "Ã‘": "Ñ"
};

function limpiarTexto(valor) {
  let texto = String(valor ?? "").trim();
  
  // Forzar el reemplazo de caracteres rotos comunes de doble codificación
  for (const [roto, correcto] of Object.entries(CORRECCIONES)) {
    if (texto.includes(roto)) {
      texto = texto.replaceAll(roto, correcto);
    }
  }
  
  return texto;
}

function encontrarRegistros(valor) {
  if (!valor) return [];
  if (Array.isArray(valor)) return valor.flatMap(encontrarRegistros);
  if (typeof valor !== "object") return [];

  const codigoPostal = valor.d_codigo ?? valor.codigoPostal ?? valor.codigo_postal;
  const colonia = valor.d_asenta ?? valor.colonia ?? valor.asentamiento;

  if (codigoPostal && colonia) {
    return [valor];
  }

  return Object.values(valor).flatMap(encontrarRegistros);
}

async function generarCatalogo() {
  console.log("Leyendo catálogo de códigos postales con sanitización de texto...");

  const xml = await readFile(rutaXML, "utf8");

  const parser = new XMLParser({
    ignoreAttributes: false,
    trimValues: true,
    parseTagValue: false,
    parseAttributeValue: false,
  });

  const documento = parser.parse(xml);
  const registros = encontrarRegistros(documento);

  if (registros.length === 0) {
    throw new Error("No se encontraron registros dentro del XML.");
  }

  const catalogo = {};

  for (const registro of registros) {
    const codigoPostal = limpiarTexto(
      registro.d_codigo ?? registro.codigoPostal ?? registro.codigo_postal
    ).padStart(5, "0");

    const colonia = limpiarTexto(registro.d_asenta ?? registro.colonia ?? registro.asentamiento);
    const tipoAsentamiento = limpiarTexto(registro.d_tipo_asenta ?? registro.tipoAsentamiento ?? registro.tipo_asentamiento);
    const municipio = limpiarTexto(registro.D_mnpio ?? registro.d_mnpio ?? registro.municipio);
    const estado = limpiarTexto(registro.d_estado ?? registro.estado);
    const ciudad = limpiarTexto(registro.d_ciudad ?? registro.ciudad);

    if (!codigoPostal || !colonia) {
      continue;
    }

    if (!catalogo[codigoPostal]) {
      catalogo[codigoPostal] = {
        codigoPostal,
        pais: "MÉXICO",
        estado,
        municipio,
        ciudad,
        colonias: [],
      };
    }

    const coloniaExistente = catalogo[codigoPostal].colonias.some(
      (item) => item.nombre === colonia
    );

    if (!coloniaExistente) {
      catalogo[codigoPostal].colonias.push({
        nombre: colonia,
        tipo: tipoAsentamiento,
      });
    }
  }

  for (const codigoPostal of Object.keys(catalogo)) {
    catalogo[codigoPostal].colonias.sort((a, b) =>
      a.nombre.localeCompare(b.nombre, "es")
    );
  }

  await writeFile(rutaJSON, JSON.stringify(catalogo, null, 2), "utf8");

  console.log(`Catálogo generado y corregido: ${Object.keys(catalogo).length} códigos postales.`);
}

generarCatalogo().catch((error) => {
  console.error("Error al generar el catálogo:");
  console.error(error);
  process.exit(1);
});