import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DeferredApplyToEventModal } from "@/components/events/DeferredApplyToEventModal";
import { AppIcon } from "@/components/shared/Icon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { canShowEventApplication } from "@/lib/event-detail";
import {
  musicianOpportunityLabels,
  type MusicianOpportunityState,
} from "@/lib/musician-event-board";

interface EventParticipationPanelProps {
  eventId: string;
  eventTitle: string;
  projects: Array<{
    id: string;
    nombre: string;
    state: MusicianOpportunityState;
  }>;
  disabledReason?: string;
  embedded?: boolean;
}

const opportunityDescriptions: Partial<Record<MusicianOpportunityState, string>> = {
  PENDIENTE: "Tu postulación fue enviada. Estás esperando una respuesta del organizador.",
  NEGOCIANDO: "El organizador aceptó tu propuesta y la contratación está en negociación.",
  CONFIRMADA: "Tu banda está confirmada para esta fecha.",
  COMPLETADA: "La participación de tu banda en esta fecha fue completada.",
  RECHAZADA: "El organizador rechazó esta postulación.",
  CANCELADA: "Esta postulación o contratación fue cancelada.",
};

export function EventParticipationPanel({
  eventId,
  eventTitle,
  projects,
  disabledReason,
  embedded = false,
}: EventParticipationPanelProps) {
  const hasNegotiation = projects.some((project) => project.state === "NEGOCIANDO");
  const showApplication = canShowEventApplication(
    projects.map((project) => project.state),
    disabledReason
  );

  const content = (
    <>
      {!embedded && (
        <>
          <p className="atp-kicker">Estado personal</p>
          <h2 id="participation-title" className="atp-heading mt-1 text-2xl sm:text-[1.75rem]">
            Tu participación
          </h2>
        </>
      )}

      {projects.length === 0 ? (
        <div className="border-l-2 border-border-control pl-3.5 text-sm text-muted-foreground">
          <p>Necesitás un proyecto musical activo para postularte a esta fecha.</p>
          <Link
            href="/dashboard/musician"
            className="mt-3 inline-flex min-h-10 items-center gap-1.5 font-semibold text-signal-red underline-offset-4 transition-colors hover:text-signal-red-hover hover:underline"
          >
            <span>Ir a mis proyectos</span>
            <AppIcon icon={ArrowRight} size="sm" />
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-border-subtle/80 border-y border-border-subtle/80">
          {projects.map((project) => (
            <li key={project.id} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-foreground">{project.nombre}</span>
                <StatusBadge status={musicianOpportunityLabels[project.state]} />
              </div>
              {opportunityDescriptions[project.state] && (
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {opportunityDescriptions[project.state]}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      {projects.length > 0 && showApplication && (
        <div className="mt-4">
          <DeferredApplyToEventModal
            eventId={eventId}
            eventTitle={eventTitle}
            projects={projects}
          />
        </div>
      )}

      {projects.length > 0 && disabledReason && (
        <p className="mt-4 border-l-2 border-border-control pl-3.5 text-sm text-muted-foreground">
          {disabledReason}
        </p>
      )}

      {hasNegotiation && (
        <Link
          href="/dashboard/musician"
          className="atp-button atp-button-secondary mt-3 w-full text-sm font-semibold"
        >
          <span>Ver negociación</span>
          <AppIcon icon={ArrowRight} size="sm" />
        </Link>
      )}
    </>
  );

  if (embedded) {
    return <div className="space-y-4">{content}</div>;
  }

  return (
    <section aria-labelledby="participation-title" className="space-y-4">
      {content}
    </section>
  );
}
