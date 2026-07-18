import { z } from "zod";

/**
 * Estructura exacta que esperamos obtener al analizar
 * una tarjeta de circulación.
 *
 * Todos los campos aceptan null porque algunos documentos:
 * - pueden estar dañados;
 * - pueden ser ilegibles;
 * - pueden omitir algún dato;
 * - pueden usar una denominación distinta.
 */
export const datosTarjetaCirculacionSchema = z.object({
  vin: z.string().nullable(),

  marca: z.string().nullable(),

  modelo: z.string().nullable(),

  placas: z.string().nullable(),

  motor: z.string().nullable(),

  procedencia: z.string().nullable(),
});

export type DatosTarjetaCirculacionSchema = z.infer<
  typeof datosTarjetaCirculacionSchema
>;