import { calcularReputacion } from "@/lib/valoraciones";

export type RatingActionState = "eligible" | "already-rated" | "unavailable";

export const RATING_LABELS: Record<number, string> = {
  1: "Muy mala",
  2: "Mala",
  3: "Regular",
  4: "Muy buena",
  5: "Excelente",
};

export function getRatingLabel(score: number | null): string | null {
  if (score === null) return null;
  return RATING_LABELS[score] ?? null;
}

/**
 * Formatea una puntuación numérica según español de Argentina:
 * enteros sin decimales ("5") y decimales con coma ("4,7", "3,5").
 */
export function formatRatingScoreEsAr(score: number): string {
  if (!Number.isFinite(score)) return "—";
  const rounded = Math.round(score * 10) / 10;
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 1,
    maximumFractionDigits: 1,
  }).format(rounded);
}

/**
 * Calcula la fracción de relleno [0..1] para una estrella en la posición `position` (1..5),
 * permitiendo representar promedios decimales (ej. 3,5 o 4,7).
 */
export function getStarFillRatio(score: number, position: number): number {
  if (!Number.isFinite(score) || score <= 0) return 0;
  const raw = score - (position - 1);
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return Math.round(raw * 100) / 100;
}

export function getVisibleRatingValue(
  selectedValue: number | null,
  previewValue: number | null
) {
  return previewValue ?? selectedValue ?? 0;
}

export function getRatingActionState(input: {
  contractStatus: string;
  isParticipant: boolean;
  hasPreviousRating: boolean;
}): RatingActionState {
  if (!input.isParticipant || input.contractStatus !== "COMPLETADO") {
    return "unavailable";
  }

  return input.hasPreviousRating ? "already-rated" : "eligible";
}

export function getProjectReputationPresentation<
  T extends { puntaje: number },
>(ratings: T[]) {
  const { total, promedio: averageScore } = calcularReputacion(ratings);

  return { total, averageScore, ratings };
}
