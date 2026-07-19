import { z } from "zod";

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