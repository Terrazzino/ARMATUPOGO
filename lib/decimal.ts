import { formatArs } from "@/lib/formatters";

export type DecimalLike =
  | number
  | string
  | { toNumber(): number }
  | { toString(): string };

/**
 * Convierte un valor decimal de Prisma (o equivalente numérico) en un `number`
 * plano seguro para cruzar límites Server Component -> Client Component o Server Actions.
 *
 * Preserva estrictamente la diferencia entre:
 * - `null` / `undefined` -> `null`
 * - `0` / `Decimal(0)` -> `0`
 * - valores monetarios positivos -> su valor numérico exacto
 */
export function serializeDecimalToNumber(
  value: DecimalLike | null | undefined
): number | null {
  if (value === null || value === undefined) return null;

  let numeric: number;
  if (typeof value === "number") {
    numeric = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return null;
    numeric = Number(trimmed);
  } else if ("toNumber" in value && typeof value.toNumber === "function") {
    numeric = value.toNumber();
  } else {
    numeric = Number(value.toString());
  }

  return Number.isFinite(numeric) ? numeric : null;
}

/**
 * Normaliza el valor crudo de un input numérico opcional de caché para React Hook Form.
 * Evita que `null`, `undefined` o `""` se conviertan involuntariamente en `0`.
 */
export function parseOptionalCacheInput(value: unknown): number | null {
  if (value === "" || value === null || value === undefined) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : Number.NaN;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return null;
    return Number(trimmed);
  }
  return Number.NaN;
}

/**
 * Formatea el caché orientativo de un proyecto musical de manera consistente en toda la UI:
 * - `null` / `undefined` -> `null` (la UI muestra "Sin definir" o "Caché a convenir")
 * - `0` / `Decimal(0)` -> `"$0"` (valor válido no negativo en el esquema de dominio)
 * - valores positivos -> importe formateado en ARS (ej. `"$150.000"`)
 */
export function formatProjectCacheArs(
  value: DecimalLike | null | undefined
): string | null {
  const numeric = serializeDecimalToNumber(value);
  if (numeric === null || numeric < 0) return null;
  return formatArs(numeric);
}
