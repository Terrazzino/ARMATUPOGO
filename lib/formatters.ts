import { formatArs } from "@/lib/ticket-price";

function toValidDate(input: Date | string): Date | null {
  const parsed = input instanceof Date ? input : new Date(input);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Formatea una hora en formato argentino de 24 horas (ej. "17:00").
 * Evita el sufijo "p. m." / "a. m." que algunos entornos producen con toLocaleTimeString("es-AR").
 */
export function formatTime24h(dateInput: Date | string): string {
  const date = toValidDate(dateInput);
  if (!date) return "";
  return date.toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Formatea un rango horario 24h: "17:00 a 21:00 hs". */
export function formatTimeRange24h(
  startsAt: Date | string,
  endsAt: Date | string
): string {
  const start = formatTime24h(startsAt);
  const end = formatTime24h(endsAt);
  if (!start || !end) return "";
  return `${start} a ${end} hs`;
}

/**
 * Formatea una fecha larga en español argentino capitalizando solo la primera letra:
 * "Domingo, 6 de diciembre" o "Domingo, 6 de diciembre de 2026".
 */
export function formatLongDateEsAr(
  dateInput: Date | string,
  options: { includeYear?: boolean } = {}
): string {
  const date = toValidDate(dateInput);
  if (!date) return "";
  const formatted = date.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...(options.includeYear ? { year: "numeric" } : {}),
  });
  return capitalizeFirst(formatted);
}

/** Formatea una fecha corta numérica DD/MM/AAAA: "06/12/2026". */
export function formatShortDateEsAr(dateInput: Date | string): string {
  const date = toValidDate(dateInput);
  if (!date) return "";
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/** Devuelve día (2 dígitos) y mes abreviado sin punto para badges de fecha. */
export function formatDayMonthBadge(dateInput: Date | string): {
  day: string;
  month: string;
} {
  const date = toValidDate(dateInput);
  if (!date) return { day: "--", month: "---" };
  return {
    day: date.toLocaleDateString("es-AR", { day: "2-digit" }),
    month: date
      .toLocaleDateString("es-AR", { month: "short" })
      .replace(".", ""),
  };
}

/**
 * Formatea una fecha compacta editorial en español argentino:
 * ej. "DOM, 06 DE DIC".
 */
export function formatEditorialDateShortEsAr(dateInput: Date | string): string {
  const date = toValidDate(dateInput);
  if (!date) return "";
  const weekday = date
    .toLocaleDateString("es-AR", { weekday: "short" })
    .replace(".", "")
    .toUpperCase();
  const day = date.toLocaleDateString("es-AR", { day: "2-digit" });
  const month = date
    .toLocaleDateString("es-AR", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  return `${weekday}, ${day} DE ${month}`;
}

/** Formatea un monto en pesos argentinos reutilizando formatArs ("$50.000"). */
export function formatCurrencyArs(
  value: number | string | { toString(): string } | null | undefined
): string | null {
  if (value === null || value === undefined || value === "") return null;
  const amount = Number(value.toString());
  if (!Number.isFinite(amount)) return null;
  return formatArs(amount);
}

export { formatArs };
