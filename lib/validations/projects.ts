/**
 * Esquemas de validación Zod para Proyectos Musicales.
 *
 * @see docs/spec.md H2
 */

import { z } from "zod";
import { VALIDATION_LIMITS } from "@/lib/constants";

export const projectIdSchema = z.string().uuid("ID de proyecto inválido");

export const proyectoMusicalSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(
      VALIDATION_LIMITS.NAME_MIN_LENGTH,
      `El nombre artístico debe tener al menos ${VALIDATION_LIMITS.NAME_MIN_LENGTH} caracteres`
    )
    .max(
      VALIDATION_LIMITS.NAME_MAX_LENGTH,
      `El nombre artístico no puede superar los ${VALIDATION_LIMITS.NAME_MAX_LENGTH} caracteres`
    ),
  genero: z
    .string()
    .trim()
    .min(2, "El género musical es obligatorio")
    .max(50, "El género musical no puede superar los 50 caracteres"),
  descripcion: z
    .string()
    .trim()
    .max(
      VALIDATION_LIMITS.DESCRIPTION_MAX_LENGTH,
      `La descripción no puede superar los ${VALIDATION_LIMITS.DESCRIPTION_MAX_LENGTH} caracteres`
    )
    .optional()
    .or(z.literal("")),
  cacheAproximado: z
    .number()
    .min(0, "El caché aproximado no puede ser negativo")
    .max(VALIDATION_LIMITS.MAX_PRICE, "El monto supera el límite permitido")
    .optional()
    .nullable(),
  ubicacion: z.string().trim().max(100).optional().or(z.literal("")),
  ciudad: z.string().trim().max(100).optional().or(z.literal("")),
  imagenUrl: z.string().url("URL de imagen inválida").optional().or(z.literal("")),
  spotifyUrl: z.string().url("URL de Spotify inválida").optional().or(z.literal("")),
  youtubeUrl: z.string().url("URL de YouTube inválida").optional().or(z.literal("")),
  instagramUrl: z.string().url("URL de Instagram inválida").optional().or(z.literal("")),
  sitioWebUrl: z.string().url("URL de sitio web inválida").optional().or(z.literal("")),
  enlacesPersonalizados: z
    .array(
      z.object({
        title: z.string().min(1, "El título del enlace es requerido").max(50),
        url: z.string().url("URL inválida"),
      })
    )
    .optional()
    .default([]),
}).strict();

export type ProyectoMusicalFormInput = z.input<typeof proyectoMusicalSchema>;
export type ProyectoMusicalInput = z.output<typeof proyectoMusicalSchema>;
