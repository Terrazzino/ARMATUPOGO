import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DeferredApplyToEventModal } from "@/components/events/DeferredApplyToEventModal";
import { EditorialFlyerVisual } from "@/components/events/EventCard";
import { AppIcon } from "@/components/shared/Icon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  formatCurrencyArs,
  formatEditorialDateShortEsAr,
  formatTimeRange24h,
} from "@/lib/formatters";
import {
  getEventOpportunityState,
  getProjectOpportunityState,
  musicianOpportunityLabels,
} from "@/lib/musician-event-board";
import type { EstadoContratacion, EstadoPostulacion } from "@/lib/types";

interface MusicianEventCardProps {
  event: {
    id: string;
    titulo: string;
    startsAt: Date | string;
    endsAt: Date | string;
    ubicacion: string;
    nombreLugar: string | null;
    ciudad: string | null;
    bannerUrl: string | null;
    cacheOfrecido: number | string | { toString(): string } | null;
    cantidadMusicosRequerida: number;
    confirmedCount: number;
    hasStarted: boolean;
    postulations: Array<{
      proyectoMusicalId: string;
      estado: EstadoPostulacion;
    }>;
    contracts: Array<{
      proyectoMusicalId: string;
      estado: EstadoContratacion;
    }>;
  };
  projects: Array<{ id: string; nombre: string }>;
  prioritizeImage?: boolean;
}

export function MusicianEventCard({
  event,
  projects,
  prioritizeImage = false,
}: MusicianEventCardProps) {
  const editorialDate = formatEditorialDateShortEsAr(event.startsAt);
  const timeRange = formatTimeRange24h(event.startsAt, event.endsAt);
  const cache = formatCurrencyArs(event.cacheOfrecido);
  const eventState = getEventOpportunityState({
    postulations: event.postulations,
    contracts: event.contracts,
  });
  const isFull = event.confirmedCount >= event.cantidadMusicosRequerida;
  const projectsWithState = projects.map((project) => ({
    ...project,
    state: getProjectOpportunityState({
      projectId: project.id,
      postulations: event.postulations,
      contracts: event.contracts,
    }),
  }));
  const disabledReason = event.hasStarted
    ? "Este evento ya comenzó y no acepta postulaciones."
    : isFull
      ? "La convocatoria ya completó sus cupos confirmados."
      : undefined;
  const opportunityLabel =
    eventState === "DISPONIBLE" && event.hasStarted
      ? "Evento iniciado"
      : eventState === "DISPONIBLE" && isFull
        ? "Convocatoria completa"
        : musicianOpportunityLabels[eventState];

  return (
    <article className="group flex h-full min-w-0 flex-col border-b border-border-subtle/70 pb-4">
      <Link
        href={`/events/${event.id}`}
        aria-label={`Ver detalles de ${event.titulo}`}
        className="relative block aspect-[4/5] w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0F0F0E] transition-colors group-hover:border-border-control"
      >
        <EditorialFlyerVisual
          bannerUrl={event.bannerUrl}
          titulo={event.titulo}
          editorialDate={editorialDate}
          prioritizeImage={prioritizeImage}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="atp-mono text-xs font-semibold tracking-[0.03em] text-signal-red uppercase">
            {editorialDate} · {timeRange}
          </p>
          <StatusBadge status={opportunityLabel} />
        </div>

        <h2 className="mt-1.5 font-display text-[1.65rem] leading-[0.98] tracking-[0.02em] text-foreground uppercase sm:text-[1.85rem]">
          <Link
            href={`/events/${event.id}`}
            className="transition-colors hover:text-signal-red"
          >
            {event.titulo}
          </Link>
        </h2>

        <div className="mt-2 flex items-start gap-1.5">
          <AppIcon
            icon={MapPin}
            size="sm"
            className="mt-0.5 text-muted-foreground"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {event.nombreLugar || "Lugar a confirmar"}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {event.ubicacion}
              {event.ciudad ? ` · ${event.ciudad}` : ""}
            </p>
          </div>
        </div>

        <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border-subtle/50 pt-2.5 text-xs">
          {cache && (
            <div className="flex items-baseline gap-1.5">
              <dt className="text-subtle-foreground">Caché:</dt>
              <dd className="atp-mono font-semibold text-foreground">{cache}</dd>
            </div>
          )}
          <div className="flex items-baseline gap-1.5">
            <dt className="text-subtle-foreground">Cupos:</dt>
            <dd className="atp-mono font-semibold text-foreground">
              {event.confirmedCount}/{event.cantidadMusicosRequerida} bandas
            </dd>
          </div>
        </dl>

        <div className="mt-auto space-y-2 pt-3.5">
          <DeferredApplyToEventModal
            eventId={event.id}
            eventTitle={event.titulo}
            projects={projectsWithState}
            disabledReason={disabledReason}
          />
          <Link
            href={`/events/${event.id}`}
            className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-sm border border-border-subtle px-3 text-xs font-semibold text-muted-foreground transition-colors hover:border-border-control hover:text-foreground"
          >
            <span>Ver recital</span>
            <AppIcon icon={ArrowRight} size="sm" />
          </Link>
        </div>
      </div>
    </article>
  );
}
