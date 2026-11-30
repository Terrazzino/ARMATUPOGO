"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CalendarDays,
  CheckCircle2,
  Handshake,
  MapPin,
  Music2,
  Search,
} from "lucide-react";
import { DeferredCreateProjectModal } from "@/components/projects/DeferredCreateProjectModal";
import { RockStarRating } from "@/components/ratings/RockStarRating";
import { AppIcon } from "@/components/shared/Icon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatShortDateEsAr, formatTimeRange24h } from "@/lib/formatters";
import {
  dispatchMusicianEngagementsTab,
  type MusicianDashboardOverview as MusicianDashboardOverviewData,
} from "@/lib/musician-dashboard-overview";
import { dispatchWorkspaceHashChange } from "@/lib/workspace-navigation";

interface MusicianDashboardOverviewProps {
  firstName: string;
  overview: MusicianDashboardOverviewData;
}

function getDateStampParts(dateInput: Date | string) {
  const date = new Date(dateInput);
  const day = new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(date);
  const month = new Intl.DateTimeFormat("es-AR", {
    month: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  })
    .format(date)
    .replace(".", "")
    .toUpperCase();

  return { day, month };
}

function jumpToDashboardSection(
  sectionId: "musician-projects" | "musician-activity",
  activityTab?: "confirmed" | "pending" | "finished" | "cancelled"
) {
  const hash = `#${sectionId}`;
  if (activityTab) {
    dispatchMusicianEngagementsTab(activityTab);
  }
  if (typeof window !== "undefined") {
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", `/dashboard/musician${hash}`);
    }
    dispatchWorkspaceHashChange(hash);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function MusicianDashboardOverview({
  firstName,
  overview,
}: MusicianDashboardOverviewProps) {
  const { metrics, attentionItems, upcomingDates, compactProjects } = overview;

  const contextualSubtitle =
    attentionItems.length > 0
      ? `Tenés ${attentionItems.length} ${
          attentionItems.length === 1 ? "acción pendiente" : "acciones pendientes"
        } de respuesta en tu actividad.`
      : upcomingDates.length > 0
        ? "Gestioná tus proyectos musicales y prepará tus próximas fechas confirmadas."
        : "Gestioná tus proyectos musicales y encontrá tu próxima fecha en vivo.";

  const visibleUpcomingDates = upcomingDates.slice(0, 4);
  const visibleCompactProjects = compactProjects.slice(0, 4);

  return (
    <div className="flex flex-col gap-6 sm:gap-7">
      {/* A. Bienvenida editorial */}
      <section
        aria-labelledby="musician-welcome-title"
        className="order-1 relative overflow-hidden rounded-sm border border-border-subtle/80 bg-surface px-5 py-5 sm:px-6 sm:py-6"
      >
        {/* Subtle atmospheric rock photography on md+ using approved asset */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] select-none md:block"
          style={{
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.22) 52%, transparent 100%)",
            maskImage:
              "linear-gradient(to left, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.22) 52%, transparent 100%)",
          }}
        >
          <Image
            src="/branding/home-hero.optimized.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 0px, 520px"
            className="object-cover object-center opacity-75"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.2em] text-signal-red uppercase">
              Tu espacio en la escena
            </p>
            <h1
              id="musician-welcome-title"
              className="font-editorial-display mt-1.5 text-[clamp(2rem,4.5vw,2.95rem)] leading-[0.94] tracking-[-0.015em] text-foreground uppercase italic"
            >
              Hola, {firstName}.
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {contextualSubtitle}
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/events"
              className="atp-button atp-button-primary min-h-11 w-full px-5 text-sm font-bold sm:w-auto"
            >
              <AppIcon icon={Search} size="sm" />
              <span>Buscar fechas</span>
              <AppIcon icon={ArrowRight} size="sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* B. Resumen operativo (Desktop: 2do bloque en fila de 4; Mobile: 3er bloque en grilla 2x2) */}
      <section
        aria-label="Resumen operativo"
        className="order-3 grid grid-cols-2 gap-3 sm:gap-4 lg:order-2 lg:grid-cols-4"
      >
        <article className="flex flex-col justify-between rounded-sm border border-border-subtle/80 bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">Proyectos activos</span>
            <AppIcon icon={Music2} size="sm" className="shrink-0 text-signal-red" />
          </div>
          <div className="mt-3">
            <p className="atp-mono text-2xl font-bold leading-none text-foreground sm:text-3xl">
              {metrics.activeProjectsCount}
            </p>
            <p className="mt-1.5 text-xs text-subtle-foreground">
              {metrics.totalProjectsCount === metrics.activeProjectsCount
                ? metrics.totalProjectsCount === 1
                  ? "1 proyecto registrado"
                  : `${metrics.totalProjectsCount} registrados`
                : `de ${metrics.totalProjectsCount} registrados`}
            </p>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-sm border border-border-subtle/80 bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">Próximas fechas</span>
            <AppIcon icon={CalendarCheck2} size="sm" className="shrink-0 text-signal-red" />
          </div>
          <div className="mt-3">
            <p className="atp-mono text-2xl font-bold leading-none text-foreground sm:text-3xl">
              {metrics.upcomingConfirmedCount}
            </p>
            <p className="mt-1.5 text-xs text-subtle-foreground">Confirmadas vigentes</p>
          </div>
        </article>

        <article
          className={`flex flex-col justify-between rounded-sm border bg-surface p-4 ${
            metrics.activeNegotiationsCount > 0
              ? "border-danger-border/70"
              : "border-border-subtle/80"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">Negociaciones activas</span>
            <AppIcon icon={Handshake} size="sm" className="shrink-0 text-signal-red" />
          </div>
          <div className="mt-3">
            <p className="atp-mono text-2xl font-bold leading-none text-foreground sm:text-3xl">
              {metrics.activeNegotiationsCount}
            </p>
            <p className="mt-1.5 text-xs text-subtle-foreground">
              {metrics.pendingPostulationsCount > 0
                ? `+ ${metrics.pendingPostulationsCount} ${
                    metrics.pendingPostulationsCount === 1 ? "postulación" : "postulaciones"
                  }`
                : "En curso"}
            </p>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-sm border border-border-subtle/80 bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">Reputación</span>
          </div>
          <div className="mt-3">
            <RockStarRating
              score={metrics.reputationScore}
              total={metrics.reputationTotal}
              variant="compact"
              size={20}
              showValue
              showOutOfFive
              emptyLabel="Sin valoraciones"
              className="text-xl font-bold text-foreground sm:text-2xl"
            />
            <p className="mt-1.5 text-xs text-subtle-foreground">
              {metrics.reputationTotal > 0
                ? `${metrics.reputationTotal} ${
                    metrics.reputationTotal === 1 ? "valoración" : "valoraciones"
                  }`
                : "Aún sin calificaciones"}
            </p>
          </div>
        </article>
      </section>

      {/* C. Requiere tu atención (Desktop: 3er bloque; Mobile: 2do bloque) */}
      <section
        aria-labelledby="musician-attention-title"
        className="order-2 space-y-3.5 lg:order-3"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <h2
              id="musician-attention-title"
              className="font-display text-2xl leading-none tracking-[0.03em] text-foreground uppercase sm:text-[1.7rem]"
            >
              Requiere tu atención
            </h2>
            {attentionItems.length > 0 && (
              <span className="atp-mono inline-flex min-h-5 min-w-5 items-center justify-center rounded-xs bg-danger-bg px-1.5 text-xs font-semibold text-signal-red border border-danger-border/60">
                {attentionItems.length}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => jumpToDashboardSection("musician-activity", "pending")}
            className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-signal-red transition-colors hover:text-signal-red-hover"
          >
            <span>Ver toda mi actividad</span>
            <AppIcon icon={ArrowRight} size="sm" />
          </button>
        </div>

        {attentionItems.length === 0 ? (
          <div className="flex items-center gap-3 rounded-sm border border-border-subtle/70 bg-surface/70 px-4 py-3.5 text-sm text-muted-foreground">
            <AppIcon icon={CheckCircle2} size="md" className="shrink-0 text-success-text" />
            <p>
              <span className="font-medium text-foreground">Estás al día.</span> No tenés ofertas,
              invitaciones ni valoraciones pendientes de respuesta.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {attentionItems.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-3 rounded-sm border border-border-subtle/80 border-l-2 border-l-brand-red bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-xs border border-danger-border/70 bg-danger-bg px-2 py-0.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-signal-red uppercase">
                      {item.badge}
                    </span>
                    <span className="atp-mono text-xs text-subtle-foreground">
                      {formatShortDateEsAr(item.startsAt)}
                    </span>
                    {item.amountLabel && (
                      <span className="atp-mono text-xs font-semibold text-foreground">
                        · {item.amountLabel}
                      </span>
                    )}
                  </div>

                  <p className="truncate text-sm font-semibold text-foreground sm:text-[0.95rem]">
                    <Link
                      href={`/events/${item.eventId}`}
                      className="transition-colors hover:text-signal-red"
                    >
                      {item.eventTitle}
                    </Link>
                  </p>

                  <p className="truncate text-xs text-muted-foreground">
                    Proyecto: <span className="text-foreground/90">{item.projectName}</span>
                    {item.venueSummary ? ` · ${item.venueSummary}` : ""}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => jumpToDashboardSection("musician-activity", item.targetTab)}
                    className="atp-button atp-button-primary min-h-10 w-full px-4 text-xs font-semibold sm:w-auto sm:text-sm"
                  >
                    <span>{item.actionLabel}</span>
                    <AppIcon icon={ArrowRight} size="sm" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* D & E. Distribución inferior en dos columnas (Desktop: Próximas fechas + Proyectos; Mobile: apilado) */}
      <div className="order-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
        {/* D. Mis próximas fechas */}
        <section
          aria-labelledby="musician-upcoming-title"
          className="rounded-sm border border-border-subtle/80 bg-surface p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle/70 pb-3">
            <h2
              id="musician-upcoming-title"
              className="font-display text-2xl leading-none tracking-[0.03em] text-foreground uppercase"
            >
              Mis próximas fechas
            </h2>
            <button
              type="button"
              onClick={() => jumpToDashboardSection("musician-activity", "confirmed")}
              className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-signal-red transition-colors hover:text-signal-red-hover"
            >
              <span>Ver todas</span>
              <AppIcon icon={ArrowRight} size="sm" />
            </button>
          </div>

          {visibleUpcomingDates.length === 0 ? (
            <div className="flex flex-col items-start gap-3 py-6">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <AppIcon icon={CalendarDays} size="md" className="text-subtle-foreground" />
                <p className="text-sm">Todavía no tenés fechas confirmadas próximas.</p>
              </div>
              <Link href="/events" className="atp-button atp-button-secondary min-h-10 text-xs font-semibold">
                <span>Explorar cartelera</span>
                <AppIcon icon={ArrowRight} size="sm" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-border-subtle/60">
              {visibleUpcomingDates.map((dateItem) => {
                const stamp = getDateStampParts(dateItem.startsAt);
                const place = [dateItem.venueName || dateItem.location, dateItem.city]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <li
                    key={dateItem.contractId}
                    className="flex flex-col gap-3 py-3.5 first:pt-4 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xs border border-border-subtle bg-surface-elevated text-center"
                      >
                        <span className="atp-mono text-base font-bold leading-none text-foreground">
                          {stamp.day}
                        </span>
                        <span className="mt-0.5 text-[0.625rem] font-semibold tracking-[0.08em] text-signal-red uppercase">
                          {stamp.month}
                        </span>
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/events/${dateItem.eventId}`}
                            className="truncate text-sm font-semibold text-foreground transition-colors hover:text-signal-red sm:text-[0.95rem]"
                          >
                            {dateItem.eventTitle}
                          </Link>
                          <StatusBadge status={dateItem.status} />
                        </div>

                        <p className="truncate text-xs text-muted-foreground">
                          <span className="font-medium text-foreground/90">
                            {dateItem.projectName}
                          </span>
                          {" · "}
                          <span className="atp-mono">
                            {formatTimeRange24h(dateItem.startsAt, dateItem.endsAt)}
                          </span>
                        </p>

                        {place && (
                          <p className="flex items-center gap-1 truncate text-xs text-subtle-foreground">
                            <AppIcon icon={MapPin} size="sm" className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{place}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pl-[3.875rem] sm:flex-col sm:items-end sm:justify-center sm:gap-1 sm:pl-0">
                      <span className="atp-mono text-sm font-semibold text-foreground">
                        {dateItem.agreedAmountLabel}
                      </span>
                      <Link
                        href={`/events/${dateItem.eventId}`}
                        className="inline-flex min-h-8 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span>Ver detalle</span>
                        <AppIcon icon={ArrowRight} size="sm" className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* E. Mis proyectos (resumen compacto) */}
        <section
          aria-labelledby="musician-projects-summary-title"
          className="rounded-sm border border-border-subtle/80 bg-surface p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle/70 pb-3">
            <h2
              id="musician-projects-summary-title"
              className="font-display text-2xl leading-none tracking-[0.03em] text-foreground uppercase"
            >
              Mis proyectos
            </h2>
            <button
              type="button"
              onClick={() => jumpToDashboardSection("musician-projects")}
              className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-signal-red transition-colors hover:text-signal-red-hover"
            >
              <span>Administrar</span>
              <AppIcon icon={ArrowRight} size="sm" />
            </button>
          </div>

          {visibleCompactProjects.length === 0 ? (
            <div className="space-y-3 py-6">
              <p className="text-sm text-muted-foreground">
                Todavía no registraste ninguna banda o proyecto solista.
              </p>
              <DeferredCreateProjectModal />
            </div>
          ) : (
            <>
              <ul className="divide-y divide-border-subtle/60">
                {visibleCompactProjects.map((project) => (
                  <li
                    key={project.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Link
                        href={`/projects/${project.id}`}
                        aria-label={`Ver perfil de ${project.nombre}`}
                        className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0E0E0D]"
                      >
                        <Image
                          src={project.imagenUrl || "/branding/editorial/project-placeholder.webp"}
                          alt=""
                          fill
                          sizes="44px"
                          className={
                            project.imagenUrl
                              ? "object-cover"
                              : "object-cover opacity-80"
                          }
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          href={`/projects/${project.id}`}
                          className="block truncate text-sm font-semibold text-foreground transition-colors hover:text-signal-red"
                        >
                          {project.nombre}
                        </Link>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                          <span className="truncate">{project.genero}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center gap-1 font-medium ${
                              project.estaActivo ? "text-success-text" : "text-subtle-foreground"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                project.estaActivo ? "bg-success-text" : "bg-subtle-foreground"
                              }`}
                            />
                            {project.estaActivo ? "Activo" : "Inactivo"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => jumpToDashboardSection("musician-projects")}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-sm border border-border-subtle/80 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-control hover:text-foreground"
                    >
                      <span>Gestionar</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle/70 pt-3.5">
                <button
                  type="button"
                  onClick={() => jumpToDashboardSection("musician-projects")}
                  className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>
                    {compactProjects.length > visibleCompactProjects.length
                      ? `Ver todos (${compactProjects.length})`
                      : "Ir a gestión completa"}
                  </span>
                  <AppIcon icon={ArrowRight} size="sm" className="h-3.5 w-3.5" />
                </button>
                <DeferredCreateProjectModal />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
