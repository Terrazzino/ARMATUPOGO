import { describe, expect, it } from "vitest";
import {
  formatRatingScoreEsAr,
  getProjectReputationPresentation,
  getRatingActionState,
  getRatingLabel,
  getStarFillRatio,
  getVisibleRatingValue,
  RATING_LABELS,
} from "@/lib/rating-presentation";

describe("presentación de valoraciones", () => {
  it("comienza sin puntuación activa", () => {
    expect(getVisibleRatingValue(null, null)).toBe(0);
  });

  it.each([1, 2, 3, 4, 5])("representa la selección válida %i de 5", (score) => {
    expect(getVisibleRatingValue(score, null)).toBe(score);
  });

  it("muestra la vista previa y luego recupera la selección existente", () => {
    expect(getVisibleRatingValue(2, 4)).toBe(4);
    expect(getVisibleRatingValue(2, null)).toBe(2);
  });

  it("habilita la acción sólo para un participante de un contrato completado sin valoración previa", () => {
    expect(getRatingActionState({
      contractStatus: "COMPLETADO",
      isParticipant: true,
      hasPreviousRating: false,
    })).toBe("eligible");
  });

  it("reutiliza el estado previo e impide una segunda valoración", () => {
    expect(getRatingActionState({
      contractStatus: "COMPLETADO",
      isParticipant: true,
      hasPreviousRating: true,
    })).toBe("already-rated");
  });

  it.each(["ACORDADO", "NEGOCIANDO", "CANCELADO"])(
    "no expone la acción para una contratación %s",
    (contractStatus) => {
      expect(getRatingActionState({
        contractStatus,
        isParticipant: true,
        hasPreviousRating: false,
      })).toBe("unavailable");
    }
  );

  it("no habilita la acción para una persona ajena al contrato", () => {
    expect(getRatingActionState({
      contractStatus: "COMPLETADO",
      isParticipant: false,
      hasPreviousRating: false,
    })).toBe("unavailable");
  });

  it("presenta la reputación sin alterar promedio, total ni orden del historial", () => {
    const ratings = [
      { id: "reciente", puntaje: 5 },
      { id: "intermedia", puntaje: 4 },
      { id: "anterior", puntaje: 4 },
    ];

    expect(getProjectReputationPresentation(ratings)).toEqual({
      total: 3,
      averageScore: 4.3,
      ratings,
    });
  });

  it("presenta una reputación vacía de forma consistente", () => {
    expect(getProjectReputationPresentation([])).toEqual({
      total: 0,
      averageScore: 0,
      ratings: [],
    });
  });

  it("formatea puntuaciones en español de Argentina con coma decimal", () => {
    expect(formatRatingScoreEsAr(5)).toBe("5");
    expect(formatRatingScoreEsAr(3.5)).toBe("3,5");
    expect(formatRatingScoreEsAr(4.7)).toBe("4,7");
    expect(formatRatingScoreEsAr(4.0)).toBe("4");
  });

  it("calcula el relleno proporcional de estrellas Rock Star para enteros y decimales", () => {
    expect([1, 2, 3, 4, 5].map((pos) => getStarFillRatio(3.5, pos))).toEqual([1, 1, 1, 0.5, 0]);
    expect([1, 2, 3, 4, 5].map((pos) => getStarFillRatio(4.7, pos))).toEqual([1, 1, 1, 1, 0.7]);
    expect([1, 2, 3, 4, 5].map((pos) => getStarFillRatio(0, pos))).toEqual([0, 0, 0, 0, 0]);
    expect([1, 2, 3, 4, 5].map((pos) => getStarFillRatio(5, pos))).toEqual([1, 1, 1, 1, 1]);
  });

  it("expone las etiquetas orientativas de 1 a 5 para el selector interactivo", () => {
    expect(RATING_LABELS).toEqual({
      1: "Muy mala",
      2: "Mala",
      3: "Regular",
      4: "Muy buena",
      5: "Excelente",
    });
    expect(getRatingLabel(1)).toBe("Muy mala");
    expect(getRatingLabel(5)).toBe("Excelente");
    expect(getRatingLabel(null)).toBeNull();
  });
});
