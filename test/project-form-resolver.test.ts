import { describe, expect, it } from "vitest";
import { zodResolver } from "@hookform/resolvers/zod";
import { proyectoMusicalSchema } from "@/lib/validations/projects";

describe("project form resolver", () => {
  it("maps empty project fields to React Hook Form errors", async () => {
    const resolve = zodResolver(proyectoMusicalSchema);

    const result = await resolve(
      {
        nombre: "",
        genero: "",
        descripcion: "",
        ciudad: "",
        cacheAproximado: undefined,
        enlacesPersonalizados: [],
      },
      undefined,
      {
        criteriaMode: "firstError",
        fields: {},
        names: [],
        shouldUseNativeValidation: false,
      },
    );

    expect(result.values).toEqual({});
    expect(result.errors.nombre?.message).toBeTruthy();
    expect(result.errors.genero?.message).toBeTruthy();
  });
});
