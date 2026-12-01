import { Prisma } from "@prisma/client";
import { describe, expect, it } from "vitest";
import {
  formatProjectCacheArs,
  parseOptionalCacheInput,
  serializeDecimalToNumber,
} from "@/lib/decimal";
import { buildMusicianDashboardOverview } from "@/lib/musician-dashboard-overview";

describe("Prisma Decimal serialization across Server -> Client boundaries", () => {
  it("normalizes real Prisma.Decimal instances while preserving null, zero, and positive values", () => {
    expect(serializeDecimalToNumber(null)).toBeNull();
    expect(serializeDecimalToNumber(undefined)).toBeNull();
    expect(serializeDecimalToNumber("")).toBeNull();

    const zeroDecimal = new Prisma.Decimal(0);
    const integerDecimal = new Prisma.Decimal("150000");
    const fractionalDecimal = new Prisma.Decimal("125000.50");

    expect(serializeDecimalToNumber(zeroDecimal)).toBe(0);
    expect(serializeDecimalToNumber(integerDecimal)).toBe(150000);
    expect(serializeDecimalToNumber(fractionalDecimal)).toBe(125000.5);
    expect(serializeDecimalToNumber(0)).toBe(0);
    expect(serializeDecimalToNumber(50000)).toBe(50000);
    expect(serializeDecimalToNumber("75000")).toBe(75000);
  });

  it("does not convert null, undefined, or empty string cache input into zero", () => {
    expect(parseOptionalCacheInput(null)).toBeNull();
    expect(parseOptionalCacheInput(undefined)).toBeNull();
    expect(parseOptionalCacheInput("")).toBeNull();
    expect(parseOptionalCacheInput("   ")).toBeNull();

    expect(parseOptionalCacheInput("0")).toBe(0);
    expect(parseOptionalCacheInput(0)).toBe(0);
    expect(parseOptionalCacheInput("50000")).toBe(50000);
    expect(parseOptionalCacheInput(150000)).toBe(150000);
  });

  it("formats project cache consistently across null, zero, and positive Prisma.Decimal values", () => {
    expect(formatProjectCacheArs(null)).toBeNull();
    expect(formatProjectCacheArs(undefined)).toBeNull();
    expect(formatProjectCacheArs(new Prisma.Decimal(0))).toBe("$0");
    expect(formatProjectCacheArs(0)).toBe("$0");
    expect(formatProjectCacheArs(new Prisma.Decimal("150000"))).toBe("$150.000");
    expect(formatProjectCacheArs(100000)).toBe("$100.000");
  });

  it("strips Prisma.Decimal and extra fields when building MusicianDashboardOverview compactProjects", () => {
    const rawPrismaProject = {
      id: "11111111-1111-4111-8111-111111111111",
      usuarioId: "user-1",
      nombre: "Los Pogo",
      genero: "Rock nacional",
      descripcion: "Banda",
      cacheAproximado: new Prisma.Decimal("150000"),
      ciudad: "Rosario",
      imagenUrl: null,
      estaActivo: true,
      creadoEn: new Date("2026-01-01T00:00:00Z"),
      actualizadoEn: new Date("2026-01-01T00:00:00Z"),
    };

    const overview = buildMusicianDashboardOverview({
      projects: [rawPrismaProject],
      contracts: [],
      postulations: [],
      reputation: { averageScore: 0, total: 0 },
      currentUserId: "user-1",
    });

    expect(overview.compactProjects).toHaveLength(1);
    const compact = overview.compactProjects[0];
    expect(compact).toEqual({
      id: "11111111-1111-4111-8111-111111111111",
      nombre: "Los Pogo",
      genero: "Rock nacional",
      ciudad: "Rosario",
      imagenUrl: null,
      estaActivo: true,
    });
    expect("cacheAproximado" in compact).toBe(false);
    expect(Object.values(compact).some((v) => v instanceof Prisma.Decimal)).toBe(false);
  });
});
