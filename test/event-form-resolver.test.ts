import { describe, expect, it } from "vitest";
import { zodResolver } from "@hookform/resolvers/zod";
import { eventoCreateSchema, eventoEditFormSchema } from "@/lib/validations/events";

describe("event form resolver (RHF + Zod 4 regression)", () => {
  it("maps empty create-event fields to React Hook Form errors without throwing", async () => {
    const resolve = zodResolver(eventoCreateSchema);

    const result = await resolve(
      {
        titulo: "",
        descripcion: "",
        startsAt: "",
        endsAt: "",
        ubicacion: "",
        nombreLugar: "",
        ciudad: "",
        cantidadMusicosRequerida: 1,
        cacheOfrecido: undefined,
        precioEntrada: Number.NaN,
        bannerUrl: "",
      },
      undefined,
      {
        criteriaMode: "firstError",
        fields: {},
        names: [],
        shouldUseNativeValidation: false,
      }
    );

    expect(result.values).toEqual({});
    expect(result.errors.titulo?.message).toBeTruthy();
    expect(result.errors.ubicacion?.message).toBeTruthy();
  });

  it("maps invalid edit-event fields cleanly via eventoEditFormSchema", async () => {
    const resolve = zodResolver(eventoEditFormSchema);

    const result = await resolve(
      {
        titulo: "ab",
        descripcion: "",
        startsAt: "2027-06-15T20:00",
        endsAt: "2027-06-15T23:00",
        ubicacion: "",
        nombreLugar: "",
        ciudad: "",
        cantidadMusicosRequerida: 1,
        cacheOfrecido: undefined,
        precioEntrada: Number.NaN,
        bannerUrl: "",
      },
      undefined,
      {
        criteriaMode: "firstError",
        fields: {},
        names: [],
        shouldUseNativeValidation: false,
      }
    );

    expect(result.values).toEqual({});
    expect(result.errors.titulo?.message).toBeTruthy();
    expect(result.errors.ubicacion?.message).toBeTruthy();
  });
});
