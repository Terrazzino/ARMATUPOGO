import {
  formatAgreedAmount,
  getMusicianContractActionState,
  groupMusicianEngagements,
  type MusicianContractStatus,
  type MusicianPostulationStatus,
} from "@/lib/musician-engagements";

export interface DashboardProjectInput {
  id: string;
  nombre: string;
  genero: string;
  ciudad?: string | null;
  imagenUrl?: string | null;
  estaActivo: boolean;
}

export interface DashboardContractInput {
  id: string;
  estado: MusicianContractStatus;
  postulacionId?: string | null;
  creadoPorId?: string | null;
  montoPactado?: number | null;
  fechaAcuerdo?: Date | string | null;
  motivoCancelacion?: string | null;
  hasCurrentUserRating: boolean;
  evento: {
    id: string;
    titulo: string;
    startsAt: Date | string;
    endsAt: Date | string;
    ubicacion: string;
    nombreLugar?: string | null;
    ciudad?: string | null;
    estado: "PUBLICADO" | "CANCELADO";
  };
  proyectoMusical: {
    id: string;
    nombre: string;
    genero: string;
  };
  organizador: {
    nombre: string;
    apellido: string;
  };
  ofertas?: Array<{
    id: string;
    monto: number;
    estado: string;
    remitenteId?: string;
    creadoEn: Date | string;
  }>;
}

export interface DashboardPostulationInput {
  id: string;
  estado: MusicianPostulationStatus;
  evento: {
    id: string;
    titulo: string;
    startsAt: Date | string;
    endsAt: Date | string;
    estado: "PUBLICADO" | "CANCELADO";
  };
}

export type MusicianAttentionKind = "invitation" | "offer" | "completion" | "rating";

export interface MusicianAttentionItem {
  id: string;
  contractId: string;
  eventId: string;
  kind: MusicianAttentionKind;
  badge: string;
  eventTitle: string;
  projectName: string;
  organizerName: string;
  startsAt: Date | string;
  venueSummary: string;
  amountLabel: string | null;
  actionLabel: string;
  targetTab: "pending" | "finished";
}

export interface MusicianUpcomingDateItem {
  contractId: string;
  eventId: string;
  eventTitle: string;
  projectName: string;
  startsAt: Date | string;
  endsAt: Date | string;
  venueName: string | null;
  location: string;
  city: string | null;
  agreedAmountLabel: string;
  status: MusicianContractStatus;
}

export interface MusicianDashboardMetrics {
  activeProjectsCount: number;
  totalProjectsCount: number;
  upcomingConfirmedCount: number;
  activeNegotiationsCount: number;
  pendingPostulationsCount: number;
  reputationScore: number | null;
  reputationTotal: number;
}

export interface MusicianDashboardOverview {
  metrics: MusicianDashboardMetrics;
  attentionItems: MusicianAttentionItem[];
  upcomingDates: MusicianUpcomingDateItem[];
  compactProjects: DashboardProjectInput[];
}

function buildVenueSummary(evento: {
  nombreLugar?: string | null;
  ubicacion: string;
  ciudad?: string | null;
}) {
  const parts = [evento.nombreLugar || evento.ubicacion, evento.ciudad].filter(
    (part): part is string => Boolean(part && part.trim())
  );
  return parts.join(" · ");
}

export function buildMusicianDashboardOverview(input: {
  projects: DashboardProjectInput[];
  contracts: DashboardContractInput[];
  postulations: DashboardPostulationInput[];
  reputation: { averageScore: number; total: number };
  currentUserId: string;
  now?: Date;
}): MusicianDashboardOverview {
  const now = input.now ?? new Date();
  const groups = groupMusicianEngagements(input.contracts, input.postulations, now);

  const activeProjectsCount = input.projects.filter((project) => project.estaActivo).length;
  const activeNegotiations = groups.pending.filter((entry) => entry.kind === "contract");
  const pendingPostulations = groups.pending.filter((entry) => entry.kind === "postulation");

  const attentionItems: MusicianAttentionItem[] = [];

  for (const entry of activeNegotiations) {
    const contract = entry.item;
    const latestOffer = contract.ofertas?.[0];
    const isDirectInvitation =
      !contract.postulacionId &&
      Boolean(contract.creadoPorId) &&
      contract.creadoPorId !== input.currentUserId;
    const hasCounterpartyPendingOffer =
      latestOffer?.estado === "PROPUESTA" &&
      Boolean(latestOffer.remitenteId) &&
      latestOffer.remitenteId !== input.currentUserId;

    const organizerName = `${contract.organizador.nombre} ${contract.organizador.apellido}`.trim();

    if (isDirectInvitation && (!latestOffer || hasCounterpartyPendingOffer)) {
      attentionItems.push({
        id: `invitation-${contract.id}`,
        contractId: contract.id,
        eventId: contract.evento.id,
        kind: "invitation",
        badge: "Invitación recibida",
        eventTitle: contract.evento.titulo,
        projectName: contract.proyectoMusical.nombre,
        organizerName,
        startsAt: contract.evento.startsAt,
        venueSummary: buildVenueSummary(contract.evento),
        amountLabel:
          latestOffer && Number.isFinite(latestOffer.monto)
            ? `$${latestOffer.monto.toLocaleString("es-AR")}`
            : null,
        actionLabel: "Responder invitación",
        targetTab: "pending",
      });
      continue;
    }

    if (hasCounterpartyPendingOffer && latestOffer) {
      attentionItems.push({
        id: `offer-${contract.id}`,
        contractId: contract.id,
        eventId: contract.evento.id,
        kind: "offer",
        badge: "Oferta recibida",
        eventTitle: contract.evento.titulo,
        projectName: contract.proyectoMusical.nombre,
        organizerName,
        startsAt: contract.evento.startsAt,
        venueSummary: buildVenueSummary(contract.evento),
        amountLabel: Number.isFinite(latestOffer.monto)
          ? `$${latestOffer.monto.toLocaleString("es-AR")}`
          : null,
        actionLabel: "Ver negociación",
        targetTab: "pending",
      });
    }
  }

  for (const entry of groups.finished) {
    if (entry.kind !== "contract") continue;
    const contract = entry.item;
    const actionState = getMusicianContractActionState(
      contract.estado,
      contract.hasCurrentUserRating,
      contract.evento.endsAt,
      now
    );
    const organizerName = `${contract.organizador.nombre} ${contract.organizador.apellido}`.trim();

    if (actionState === "awaiting-completion") {
      attentionItems.push({
        id: `completion-${contract.id}`,
        contractId: contract.id,
        eventId: contract.evento.id,
        kind: "completion",
        badge: "Fecha realizada",
        eventTitle: contract.evento.titulo,
        projectName: contract.proyectoMusical.nombre,
        organizerName,
        startsAt: contract.evento.startsAt,
        venueSummary: buildVenueSummary(contract.evento),
        amountLabel: formatAgreedAmount(contract.estado, contract.montoPactado),
        actionLabel: "Confirmar realización",
        targetTab: "finished",
      });
    } else if (actionState === "rate-organizer") {
      attentionItems.push({
        id: `rating-${contract.id}`,
        contractId: contract.id,
        eventId: contract.evento.id,
        kind: "rating",
        badge: "Valoración pendiente",
        eventTitle: contract.evento.titulo,
        projectName: contract.proyectoMusical.nombre,
        organizerName,
        startsAt: contract.evento.startsAt,
        venueSummary: buildVenueSummary(contract.evento),
        amountLabel: null,
        actionLabel: "Valorar organizador",
        targetTab: "finished",
      });
    }
  }

  const upcomingDates: MusicianUpcomingDateItem[] = groups.confirmed
    .filter((entry) => entry.kind === "contract")
    .map(({ item: contract }) => ({
      contractId: contract.id,
      eventId: contract.evento.id,
      eventTitle: contract.evento.titulo,
      projectName: contract.proyectoMusical.nombre,
      startsAt: contract.evento.startsAt,
      endsAt: contract.evento.endsAt,
      venueName: contract.evento.nombreLugar ?? null,
      location: contract.evento.ubicacion,
      city: contract.evento.ciudad ?? null,
      agreedAmountLabel: formatAgreedAmount(contract.estado, contract.montoPactado),
      status: contract.estado,
    }));

  const compactProjects: DashboardProjectInput[] = input.projects
    .map((project) => ({
      id: project.id,
      nombre: project.nombre,
      genero: project.genero,
      ciudad: project.ciudad ?? null,
      imagenUrl: project.imagenUrl ?? null,
      estaActivo: project.estaActivo,
    }))
    .sort((a, b) => {
      if (a.estaActivo !== b.estaActivo) return a.estaActivo ? -1 : 1;
      return a.nombre.localeCompare(b.nombre, "es-AR");
    });

  return {
    metrics: {
      activeProjectsCount,
      totalProjectsCount: input.projects.length,
      upcomingConfirmedCount: upcomingDates.length,
      activeNegotiationsCount: activeNegotiations.length,
      pendingPostulationsCount: pendingPostulations.length,
      reputationScore: input.reputation.total > 0 ? input.reputation.averageScore : null,
      reputationTotal: input.reputation.total,
    },
    attentionItems,
    upcomingDates,
    compactProjects,
  };
}

export const MUSICIAN_ENGAGEMENTS_TAB_EVENT = "atp:musician-engagements-tab";

export function dispatchMusicianEngagementsTab(tab: "confirmed" | "pending" | "finished" | "cancelled") {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<string>(MUSICIAN_ENGAGEMENTS_TAB_EVENT, { detail: tab })
  );
}
