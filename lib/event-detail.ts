import type { EstadoEvento, RolUsuario } from "@/lib/types";
import type { MusicianOpportunityState } from "@/lib/musician-event-board";

export type EventTemporalState = "UPCOMING" | "ONGOING" | "PAST";

export function getEventDetailNavigation(role: RolUsuario | null) {
  if (role === "MUSICO") {
    return { variant: "dashboard" as const };
  }
  if (role === "ORGANIZADOR") {
    return { variant: "dashboard" as const };
  }
  return { variant: "public" as const };
}

export function getEventTemporalState(input: {
  startsAt: Date | string;
  endsAt: Date | string;
  now?: Date;
}): EventTemporalState {
  const now = (input.now ?? new Date()).getTime();
  if (now < new Date(input.startsAt).getTime()) return "UPCOMING";
  if (now < new Date(input.endsAt).getTime()) return "ONGOING";
  return "PAST";
}

export function getEventApplicationDisabledReason(input: {
  status: EstadoEvento;
  startsAt: Date | string;
  endsAt: Date | string;
  confirmedCount: number;
  requiredCount: number;
  now?: Date;
}) {
  if (input.status === "CANCELADO") {
    return "Este evento fue cancelado y no acepta postulaciones.";
  }

  const temporalState = getEventTemporalState(input);
  if (temporalState === "PAST") {
    return "Este evento ya finalizó y no acepta postulaciones.";
  }
  if (temporalState === "ONGOING") {
    return "Este evento ya comenzó y no acepta postulaciones.";
  }
  if (input.confirmedCount >= input.requiredCount) {
    return "La convocatoria ya completó sus cupos confirmados.";
  }

  return undefined;
}

export function hasEventFlyer(bannerUrl: string | null | undefined) {
  return Boolean(bannerUrl?.trim());
}

export function canShowEventApplication(
  projectStates: MusicianOpportunityState[],
  disabledReason?: string
) {
  return !disabledReason && projectStates.includes("DISPONIBLE");
}

/**
 * Determina en servidor si el usuario autenticado puede ver datos operativos
 * del recital (caché ofrecido, capacidad total y cupos disponibles).
 * - Visitantes sin sesión: nunca.
 * - Músicos autenticados: sí (requieren conocer condiciones para postularse).
 * - Organizadores: únicamente si son propietarios del evento.
 */
export function canViewEventOperationalDetails(
  viewer: { id: string; rol: RolUsuario } | null | undefined,
  organizerId: string
): boolean {
  if (!viewer) return false;
  if (viewer.rol === "MUSICO") return true;
  if (viewer.rol === "ORGANIZADOR") return viewer.id === organizerId;
  return false;
}

/**
 * Resuelve la etiqueta pública de estado del recital usando exclusivamente
 * el estado persistido y el estado temporal real.
 */
export function getEventPublicStatusLabel(input: {
  status: EstadoEvento;
  temporalState: EventTemporalState;
}): string {
  if (input.status === "CANCELADO") return "CANCELADO";
  if (input.temporalState === "PAST") return "Finalizado";
  if (input.temporalState === "ONGOING") return "En curso";
  return "Fecha confirmada";
}
