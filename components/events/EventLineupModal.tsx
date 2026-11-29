"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  ExternalLink,
  Globe,
  MapPin,
  Music2,
  Play,
  Users,
} from "lucide-react";
import { EditorialProjectVisual } from "@/components/projects/ProjectCard";
import { AppIcon } from "@/components/shared/Icon";
import { Modal } from "@/components/shared/Modal";

export interface LineupProject {
  id: string;
  nombre: string;
  genero: string;
  imagenUrl?: string | null;
  links: Array<{ label: string; url: string }>;
}

interface EventLineupModalProps {
  eventId: string;
  eventTitle: string;
  eventDateLabel?: string;
  eventVenueLabel?: string;
  projects: LineupProject[];
  variant?: "default" | "editorial";
}

function getExternalLinkIcon(label: string, url: string) {
  const normalized = `${label} ${url}`.toLowerCase();
  if (normalized.includes("spotify")) return Music2;
  if (normalized.includes("youtube") || normalized.includes("youtu.be")) return Play;
  if (normalized.includes("instagram")) return Camera;
  if (normalized.includes("sitio") || normalized.includes("web")) return Globe;
  return ExternalLink;
}

export function EventLineupModal({
  eventId,
  eventTitle,
  eventDateLabel,
  eventVenueLabel,
  projects,
  variant = "default",
}: EventLineupModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const countLabel =
    projects.length === 1
      ? "1 artista confirmado"
      : `${projects.length} artistas confirmados`;

  const headerMeta =
    eventDateLabel || eventVenueLabel ? (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
        {eventDateLabel && (
          <span className="atp-mono inline-flex items-center gap-1.5 font-semibold tracking-[0.04em] text-signal-red uppercase">
            <AppIcon icon={CalendarDays} size="sm" className="text-signal-red" />
            <span>{eventDateLabel}</span>
          </span>
        )}
        {eventVenueLabel && (
          <span className="inline-flex min-w-0 items-center gap-1.5 text-muted-foreground">
            <AppIcon icon={MapPin} size="sm" className="text-subtle-foreground" />
            <span className="truncate">{eventVenueLabel}</span>
          </span>
        )}
      </div>
    ) : undefined;

  return (
    <>
      {variant === "editorial" ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-elevated/80 px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-border-control hover:text-signal-red"
        >
          <AppIcon icon={Users} size="sm" className="text-signal-red" />
          <span>
            {projects.length > 0
              ? `Ver bandas (${projects.length})`
              : "Bandas de la noche"}
          </span>
        </button>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-11 flex-1 items-center justify-center border border-neutral-600 px-2 py-2 text-xs font-bold text-white transition-colors hover:border-red-500 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:min-h-10"
        >
          Bandas de la noche
        </button>
      )}

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        eyebrow="Line-up confirmado"
        title={eventTitle}
        headerMeta={headerMeta}
        closeLabel="Cerrar line-up confirmado"
        returnFocusRef={triggerRef}
        footer={
          <Link
            href={`/events/${eventId}`}
            onClick={() => setIsOpen(false)}
            className="atp-button atp-button-secondary min-h-11 w-full px-4 text-sm font-semibold sm:min-h-10 sm:w-auto"
          >
            <span>Ver detalle del recital</span>
            <AppIcon icon={ArrowRight} size="sm" />
          </Link>
        }
      >
        {projects.length === 0 ? (
          <div className="flex flex-col items-center py-6 text-center">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-border-subtle bg-surface-elevated text-subtle-foreground"
            >
              <AppIcon icon={Users} size="md" />
            </span>
            <h3 className="atp-heading mt-3 text-xl text-foreground">
              Todavía no hay artistas confirmados
            </h3>
            <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              El line-up se actualizará cuando existan bandas confirmadas para esta fecha.
            </p>
          </div>
        ) : (
          <div>
            <p className="atp-mono mb-3 text-[0.7rem] font-semibold tracking-[0.12em] text-subtle-foreground uppercase">
              {countLabel}
            </p>

            <ul className="divide-y divide-border-subtle/70">
              {projects.map((project) => (
                <li
                  key={project.id}
                  className="group grid min-w-0 grid-cols-[4.75rem_minmax(0,1fr)] items-start gap-3.5 py-4 first:pt-1 last:pb-1 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4"
                >
                  <Link
                    href={`/projects/${project.id}`}
                    onClick={() => setIsOpen(false)}
                    aria-label={`Ver perfil de ${project.nombre}`}
                    className="relative block aspect-square w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0E0E0D] transition-colors group-hover:border-border-control"
                  >
                    <EditorialProjectVisual
                      imagenUrl={project.imagenUrl}
                      nombre={project.nombre}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-col gap-2">
                    <div className="min-w-0">
                      <p className="atp-mono truncate text-[0.6875rem] font-semibold tracking-[0.08em] text-signal-red uppercase">
                        {project.genero}
                      </p>
                      <h3
                        className="mt-0.5 break-words font-display text-[1.45rem] leading-[0.96] tracking-[0.02em] text-foreground uppercase sm:text-[1.7rem]"
                        title={project.nombre}
                      >
                        <Link
                          href={`/projects/${project.id}`}
                          onClick={() => setIsOpen(false)}
                          className="transition-colors hover:text-signal-red"
                        >
                          {project.nombre}
                        </Link>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/projects/${project.id}`}
                        onClick={() => setIsOpen(false)}
                        className="atp-button atp-button-secondary min-h-11 px-3 text-xs font-semibold sm:min-h-9 sm:px-3.5"
                      >
                        <span>Ver perfil</span>
                        <AppIcon icon={ArrowRight} size="sm" />
                      </Link>

                      {project.links.map((link) => {
                        const LinkIcon = getExternalLinkIcon(link.label, link.url);
                        return (
                          <a
                            key={`${project.id}-${link.label}-${link.url}`}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-border-subtle/80 bg-canvas/50 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-control hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring sm:min-h-9"
                          >
                            <AppIcon icon={LinkIcon} size="sm" />
                            <span>{link.label}</span>
                            <span className="sr-only"> (abre en una pestaña nueva)</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </>
  );
}
