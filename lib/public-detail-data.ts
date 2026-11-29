import { cache } from "react";
import { calcularCupos } from "@/lib/cupos";
import {
  canViewEventOperationalDetails,
  getEventApplicationDisabledReason,
} from "@/lib/event-detail";
import {
  operationalEventDetailSelect,
  publicEventDetailSelect,
} from "@/lib/event-access";
import { prisma } from "@/lib/prisma";
import {
  canViewProjectCache,
  operationalProjectDetailSelect,
  publicProjectDetailSelect,
} from "@/lib/project-access";
import type { RolUsuario } from "@/lib/types";

/** Lectura pública sin memoización para consumidores fuera del render RSC. */
export async function findPublicEventDetailById(id: string) {
  try {
    return await prisma.evento.findFirst({
      where: { id, estado: "PUBLICADO" },
      select: publicEventDetailSelect,
    });
  } catch (error) {
    console.warn("Could not fetch event by ID:", (error as Error).message);
    return null;
  }
}

/** Lectura pública sin memoización para consumidores fuera del render RSC. */
export async function findPublicProjectDetailById(id: string) {
  try {
    return await prisma.proyectoMusical.findFirst({
      where: { id, estaActivo: true },
      select: publicProjectDetailSelect,
    });
  } catch (error) {
    console.warn("Could not fetch project by ID:", (error as Error).message);
    return null;
  }
}

/** Lectura interna en servidor que incluye datos operativos para filtrar según rol/propiedad. */
export async function findOperationalEventDetailById(id: string) {
  try {
    return await prisma.evento.findFirst({
      where: { id, estado: "PUBLICADO" },
      select: operationalEventDetailSelect,
    });
  } catch (error) {
    console.warn("Could not fetch operational event detail by ID:", (error as Error).message);
    return null;
  }
}

/** Lectura interna en servidor de proyecto con caché orientativo para filtrar por rol/propiedad. */
export async function findOperationalProjectDetailById(id: string) {
  try {
    return await prisma.proyectoMusical.findFirst({
      where: { id, estaActivo: true },
      select: operationalProjectDetailSelect,
    });
  } catch (error) {
    console.warn("Could not fetch operational project detail by ID:", (error as Error).message);
    return null;
  }
}

/**
 * React descarta esta memoización al finalizar la solicitud de render.
 * Sólo comparte el detalle público equivalente entre metadata y página.
 */
export const getPublicEventDetailForRender = cache(findPublicEventDetailById);
export const getOperationalEventDetailForRender = cache(findOperationalEventDetailById);
export const getPublicProjectDetailForRender = cache(findPublicProjectDetailById);
export const getOperationalProjectDetailForRender = cache(findOperationalProjectDetailById);

export interface EventDetailViewer {
  id: string;
  rol: RolUsuario;
}

/**
 * Proyección server-side del detalle de recital filtrada según el rol y la propiedad
 * del usuario actual. Garantiza que visitantes sin sesión y organizadores ajenos
 * nunca reciban caché ofrecido, capacidad máxima ni cupos disponibles.
 */
export function buildEventDetailForViewer<
  TEvent extends {
    id: string;
    estado: "PUBLICADO" | "CANCELADO";
    startsAt: Date | string;
    endsAt: Date | string;
    cantidadMusicosRequerida: number;
    cacheOfrecido: unknown;
    organizador: { id: string };
    contrataciones: Array<{ estado: "ACORDADO" | "COMPLETADO" | "NEGOCIANDO" | "CANCELADO" }>;
  },
>(event: TEvent, viewer: EventDetailViewer | null | undefined, now?: Date) {
  const canViewOperational = canViewEventOperationalDetails(viewer, event.organizador.id);
  const capacity = calcularCupos({
    cantidadRequerida: event.cantidadMusicosRequerida,
    contrataciones: event.contrataciones,
  });
  const applicationDisabledReason = getEventApplicationDisabledReason({
    status: event.estado,
    startsAt: event.startsAt,
    endsAt: event.endsAt,
    confirmedCount: capacity.cuposOcupados,
    requiredCount: capacity.cuposTotales,
    now,
  });

  const {
    cantidadMusicosRequerida: _omittedCapacity,
    cacheOfrecido: _omittedCache,
    ...publicEvent
  } = event;
  void _omittedCapacity;
  void _omittedCache;

  return {
    event: publicEvent,
    acceptsApplications: !applicationDisabledReason,
    isOwner: Boolean(viewer && viewer.rol === "ORGANIZADOR" && viewer.id === event.organizador.id),
    operational: canViewOperational
      ? {
          cacheOfrecido: event.cacheOfrecido,
          cuposOcupados: capacity.cuposOcupados,
          cuposTotales: capacity.cuposTotales,
          cuposDisponibles: capacity.cuposDisponibles,
          applicationDisabledReason,
        }
      : null,
  };
}

/**
 * Proyección server-side del detalle de proyecto musical filtrada por rol y propiedad.
 * Garantiza que visitantes sin sesión y músicos ajenos nunca reciban `cacheAproximado`.
 */
export function buildProjectDetailForViewer<
  TProject extends {
    id: string;
    cacheAproximado: unknown;
    usuario: { id: string };
  },
>(project: TProject, viewer: EventDetailViewer | null | undefined) {
  const canViewCache = canViewProjectCache(viewer, project.usuario.id);
  const isOwner = Boolean(
    viewer && viewer.rol === "MUSICO" && viewer.id === project.usuario.id
  );

  const { cacheAproximado: _omittedCache, ...publicProject } = project;
  void _omittedCache;

  return {
    project: publicProject,
    isOwner,
    operational: canViewCache
      ? {
          cacheAproximado: project.cacheAproximado,
        }
      : null,
  };
}
