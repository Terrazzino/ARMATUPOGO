import { describe, expect, it } from "vitest";
import {
  canShowEventApplication,
  canViewEventOperationalDetails,
  getEventApplicationDisabledReason,
  getEventDetailNavigation,
  getEventPublicStatusLabel,
  getEventTemporalState,
  hasEventFlyer,
} from "@/lib/event-detail";
import { buildEventDetailForViewer } from "@/lib/public-detail-data";
import { publicEventCardSelect } from "@/lib/event-access";

describe("detalle de eventos", () => {
  const now = new Date("2026-10-21T18:00:00.000Z");

  it("elige navegación pública o contextual según el rol", () => {
    expect(getEventDetailNavigation(null)).toEqual({
      variant: "public",
    });
    expect(getEventDetailNavigation("MUSICO")).toEqual({
      variant: "dashboard",
    });
    expect(getEventDetailNavigation("ORGANIZADOR")).toEqual({
      variant: "dashboard",
    });
  });

  it("mantiene identificable un evento pasado pero impide nuevas postulaciones", () => {
    const input = {
      status: "PUBLICADO" as const,
      startsAt: "2026-10-20T20:00:00.000Z",
      endsAt: "2026-10-20T23:00:00.000Z",
      confirmedCount: 1,
      requiredCount: 3,
      now,
    };

    expect(getEventTemporalState(input)).toBe("PAST");
    expect(getEventApplicationDisabledReason(input)).toContain("finalizó");
  });

  it("impide postulaciones a eventos cancelados", () => {
    expect(getEventApplicationDisabledReason({
      status: "CANCELADO",
      startsAt: "2026-10-22T20:00:00.000Z",
      endsAt: "2026-10-22T23:00:00.000Z",
      confirmedCount: 0,
      requiredCount: 3,
      now,
    })).toContain("cancelado");
  });

  it("impide postulaciones cuando los cupos están completos", () => {
    expect(getEventApplicationDisabledReason({
      status: "PUBLICADO",
      startsAt: "2026-10-22T20:00:00.000Z",
      endsAt: "2026-10-22T23:00:00.000Z",
      confirmedCount: 3,
      requiredCount: 3,
      now,
    })).toContain("cupos");
  });

  it("permite postular a un evento futuro publicado con cupos", () => {
    expect(getEventApplicationDisabledReason({
      status: "PUBLICADO",
      startsAt: "2026-10-22T20:00:00.000Z",
      endsAt: "2026-10-22T23:00:00.000Z",
      confirmedCount: 1,
      requiredCount: 3,
      now,
    })).toBeUndefined();
  });

  it("resuelve el flyer existente y el estado neutro sin imagen", () => {
    expect(hasEventFlyer("https://example.com/flyer.webp")).toBe(true);
    expect(hasEventFlyer(null)).toBe(false);
    expect(hasEventFlyer("   ")).toBe(false);
  });

  it("oculta una nueva postulación si el único proyecto ya está relacionado", () => {
    expect(canShowEventApplication(["PENDIENTE"])).toBe(false);
    expect(canShowEventApplication(["NEGOCIANDO"])).toBe(false);
    expect(canShowEventApplication(["CONFIRMADA"])).toBe(false);
    expect(canShowEventApplication(["COMPLETADA"])).toBe(false);
    expect(canShowEventApplication(["RECHAZADA"])).toBe(false);
    expect(canShowEventApplication(["CANCELADA"])).toBe(false);
  });

  it("permite postular otro proyecto elegible sin duplicar el ya relacionado", () => {
    expect(canShowEventApplication(["PENDIENTE", "DISPONIBLE"])).toBe(true);
  });

  it("oculta la acción aunque haya un proyecto disponible si el evento no acepta postulaciones", () => {
    expect(canShowEventApplication(
      ["DISPONIBLE"],
      "Este evento ya finalizó y no acepta postulaciones."
    )).toBe(false);
  });

  it("resuelve etiquetas públicas claras sin alterar estados persistidos", () => {
    expect(getEventPublicStatusLabel({ status: "PUBLICADO", temporalState: "UPCOMING" })).toBe(
      "Fecha confirmada"
    );
    expect(getEventPublicStatusLabel({ status: "PUBLICADO", temporalState: "ONGOING" })).toBe(
      "En curso"
    );
    expect(getEventPublicStatusLabel({ status: "PUBLICADO", temporalState: "PAST" })).toBe(
      "Finalizado"
    );
    expect(getEventPublicStatusLabel({ status: "CANCELADO", temporalState: "UPCOMING" })).toBe(
      "CANCELADO"
    );
  });

  describe("visibilidad server-side de caché y capacidad por rol", () => {
    const organizerId = "org-owner-1";
    const otherOrganizerId = "org-other-2";
    const musicianId = "mus-1";
    const rawEvent = {
      id: "evt-1",
      titulo: "Noche de Rock",
      estado: "PUBLICADO" as const,
      startsAt: "2026-10-22T20:00:00.000Z",
      endsAt: "2026-10-22T23:00:00.000Z",
      cantidadMusicosRequerida: 3,
      cacheOfrecido: 50000,
      organizador: { id: organizerId },
      contrataciones: [{ estado: "ACORDADO" as const }],
    };

    it("autoriza datos operativos solo a músicos y al organizador propietario", () => {
      expect(canViewEventOperationalDetails(null, organizerId)).toBe(false);
      expect(canViewEventOperationalDetails({ id: otherOrganizerId, rol: "ORGANIZADOR" }, organizerId)).toBe(false);
      expect(canViewEventOperationalDetails({ id: organizerId, rol: "ORGANIZADOR" }, organizerId)).toBe(true);
      expect(canViewEventOperationalDetails({ id: musicianId, rol: "MUSICO" }, organizerId)).toBe(true);
    });

    it("omite caché y capacidad del payload para visitantes sin sesión", () => {
      const result = buildEventDetailForViewer(rawEvent, null, now);

      expect(result.operational).toBeNull();
      expect(result.isOwner).toBe(false);
      expect(result.acceptsApplications).toBe(true);
      expect("cacheOfrecido" in result.event).toBe(false);
      expect("cantidadMusicosRequerida" in result.event).toBe(false);
      expect(JSON.stringify(result)).not.toContain("50000");
    });

    it("omite caché y capacidad para un organizador que no es propietario del evento", () => {
      const result = buildEventDetailForViewer(
        rawEvent,
        { id: otherOrganizerId, rol: "ORGANIZADOR" },
        now
      );

      expect(result.operational).toBeNull();
      expect(result.isOwner).toBe(false);
      expect("cacheOfrecido" in result.event).toBe(false);
      expect("cantidadMusicosRequerida" in result.event).toBe(false);
    });

    it("expone caché, capacidad y cupos al músico autenticado", () => {
      const result = buildEventDetailForViewer(rawEvent, { id: musicianId, rol: "MUSICO" }, now);

      expect(result.isOwner).toBe(false);
      expect(result.operational).toEqual({
        cacheOfrecido: 50000,
        cuposOcupados: 1,
        cuposTotales: 3,
        cuposDisponibles: 2,
        applicationDisabledReason: undefined,
      });
    });

    it("expone caché y capacidad al organizador propietario del evento", () => {
      const result = buildEventDetailForViewer(
        rawEvent,
        { id: organizerId, rol: "ORGANIZADOR" },
        now
      );

      expect(result.isOwner).toBe(true);
      expect(result.operational).toEqual({
        cacheOfrecido: 50000,
        cuposOcupados: 1,
        cuposTotales: 3,
        cuposDisponibles: 2,
        applicationDisabledReason: undefined,
      });
    });
  });

  describe("proyección pública de tarjetas (publicEventCardSelect)", () => {
    it("incluye imagenUrl de proyectos confirmados y excluye datos económicos u operativos privados", () => {
      const eventKeys = Object.keys(publicEventCardSelect);
      expect(eventKeys).not.toContain("cacheOfrecido");
      expect(eventKeys).not.toContain("cantidadMusicosRequerida");
      expect(eventKeys).not.toContain("organizadorId");

      const contractSelect = publicEventCardSelect.contrataciones.select;
      expect(Object.keys(contractSelect)).not.toContain("montoPactado");

      const projectSelect = contractSelect.proyectoMusical.select;
      expect(projectSelect.imagenUrl).toBe(true);
      expect(Object.keys(projectSelect)).not.toContain("cacheAproximado");
      expect(Object.keys(projectSelect)).not.toContain("usuarioId");
    });
  });
});
