import { describe, expect, it } from "vitest";
import {
  buildMusicianDashboardOverview,
  type DashboardContractInput,
  type DashboardProjectInput,
} from "@/lib/musician-dashboard-overview";

const NOW = new Date("2026-12-01T12:00:00.000Z");
const MUSICIAN_ID = "user-musician-1";
const ORGANIZER_ID = "user-organizer-1";

function baseProject(overrides: Partial<DashboardProjectInput> = {}): DashboardProjectInput {
  return {
    id: "proj-1",
    nombre: "Los Pogo Brothers",
    genero: "Rock alternativo",
    ciudad: "Rosario",
    imagenUrl: null,
    estaActivo: true,
    ...overrides,
  };
}

function baseContract(overrides: Partial<DashboardContractInput> = {}): DashboardContractInput {
  return {
    id: "ctr-1",
    estado: "ACORDADO",
    postulacionId: "post-1",
    creadoPorId: MUSICIAN_ID,
    montoPactado: 150000,
    fechaAcuerdo: "2026-11-25T15:00:00.000Z",
    motivoCancelacion: null,
    hasCurrentUserRating: false,
    evento: {
      id: "evt-1",
      titulo: "Noche de Rock",
      startsAt: "2026-12-10T21:00:00.000Z",
      endsAt: "2026-12-11T01:00:00.000Z",
      ubicacion: "Dorrego 1362",
      nombreLugar: "Floyd Rock Pub",
      ciudad: "Rosario",
      estado: "PUBLICADO",
    },
    proyectoMusical: {
      id: "proj-1",
      nombre: "Los Pogo Brothers",
      genero: "Rock alternativo",
    },
    organizador: {
      nombre: "Laura",
      apellido: "Gómez",
    },
    ofertas: [],
    ...overrides,
  };
}

describe("buildMusicianDashboardOverview", () => {
  it("derives real metrics, attention items, upcoming dates, and project ordering", () => {
    const projects = [
      baseProject({ id: "p-inactive", nombre: "Alpha Inactiva", estaActivo: false }),
      baseProject({ id: "p-active-b", nombre: "Satélites", estaActivo: true }),
      baseProject({ id: "p-active-a", nombre: "Frecuencia", estaActivo: true }),
    ];

    const contracts: DashboardContractInput[] = [
      // Confirmed upcoming date
      baseContract({ id: "ctr-confirmed", estado: "ACORDADO" }),
      // Direct invitation from organizer with pending offer
      baseContract({
        id: "ctr-invitation",
        estado: "NEGOCIANDO",
        postulacionId: null,
        creadoPorId: ORGANIZER_ID,
        montoPactado: null,
        evento: {
          ...baseContract().evento,
          id: "evt-inv",
          titulo: "Festival Independiente",
          startsAt: "2026-12-14T20:00:00.000Z",
          endsAt: "2026-12-15T00:00:00.000Z",
        },
        ofertas: [
          {
            id: "off-1",
            monto: 220000,
            estado: "PROPUESTA",
            remitenteId: ORGANIZER_ID,
            creadoEn: "2026-11-30T10:00:00.000Z",
          },
        ],
      }),
      // Counteroffer from organizer on an existing postulation
      baseContract({
        id: "ctr-offer",
        estado: "NEGOCIANDO",
        postulacionId: "post-2",
        creadoPorId: MUSICIAN_ID,
        montoPactado: null,
        evento: {
          ...baseContract().evento,
          id: "evt-off",
          titulo: "Ciclo Subsuelo",
          startsAt: "2026-12-18T21:00:00.000Z",
          endsAt: "2026-12-19T01:00:00.000Z",
        },
        ofertas: [
          {
            id: "off-2",
            monto: 180000,
            estado: "PROPUESTA",
            remitenteId: ORGANIZER_ID,
            creadoEn: "2026-11-30T12:00:00.000Z",
          },
        ],
      }),
      // Musician's own outgoing offer (should NOT appear in attention items)
      baseContract({
        id: "ctr-own-offer",
        estado: "NEGOCIANDO",
        postulacionId: "post-3",
        creadoPorId: MUSICIAN_ID,
        montoPactado: null,
        ofertas: [
          {
            id: "off-3",
            monto: 190000,
            estado: "PROPUESTA",
            remitenteId: MUSICIAN_ID,
            creadoEn: "2026-11-30T14:00:00.000Z",
          },
        ],
      }),
      // Finished & completed contract needing rating
      baseContract({
        id: "ctr-rate",
        estado: "COMPLETADO",
        hasCurrentUserRating: false,
        evento: {
          ...baseContract().evento,
          id: "evt-past",
          titulo: "Fecha Pasada",
          startsAt: "2026-11-10T21:00:00.000Z",
          endsAt: "2026-11-11T01:00:00.000Z",
        },
      }),
      // Past agreed contract awaiting completion
      baseContract({
        id: "ctr-complete",
        estado: "ACORDADO",
        hasCurrentUserRating: false,
        evento: {
          ...baseContract().evento,
          id: "evt-past-2",
          titulo: "Fecha Por Completar",
          startsAt: "2026-11-20T21:00:00.000Z",
          endsAt: "2026-11-21T01:00:00.000Z",
        },
      }),
    ];

    const overview = buildMusicianDashboardOverview({
      projects,
      contracts,
      postulations: [],
      reputation: { averageScore: 4.7, total: 12 },
      currentUserId: MUSICIAN_ID,
      now: NOW,
    });

    expect(overview.metrics).toEqual({
      activeProjectsCount: 2,
      totalProjectsCount: 3,
      upcomingConfirmedCount: 1,
      activeNegotiationsCount: 3,
      pendingPostulationsCount: 0,
      reputationScore: 4.7,
      reputationTotal: 12,
    });

    expect(overview.attentionItems.map((item) => item.kind)).toEqual([
      "invitation",
      "offer",
      "rating",
      "completion",
    ]);
    expect(overview.upcomingDates).toHaveLength(1);
    expect(overview.upcomingDates[0]?.eventTitle).toBe("Noche de Rock");
    expect(overview.compactProjects.map((project) => project.id)).toEqual([
      "p-active-a",
      "p-active-b",
      "p-inactive",
    ]);
  });

  it("handles empty states cleanly without fabricating metrics", () => {
    const overview = buildMusicianDashboardOverview({
      projects: [],
      contracts: [],
      postulations: [],
      reputation: { averageScore: 0, total: 0 },
      currentUserId: MUSICIAN_ID,
      now: NOW,
    });

    expect(overview.metrics).toEqual({
      activeProjectsCount: 0,
      totalProjectsCount: 0,
      upcomingConfirmedCount: 0,
      activeNegotiationsCount: 0,
      pendingPostulationsCount: 0,
      reputationScore: null,
      reputationTotal: 0,
    });
    expect(overview.attentionItems).toEqual([]);
    expect(overview.upcomingDates).toEqual([]);
    expect(overview.compactProjects).toEqual([]);
  });
});
