import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Ticket, User } from "lucide-react";
import { getMusicianEventContext } from "@/app/actions/events";
import { EditorialFlyerVisual } from "@/components/events/EventCard";
import { EventParticipationPanel } from "@/components/events/EventParticipationPanel";
import { ShareEventButton } from "@/components/events/ShareEventButton";
import { EditorialProjectVisual } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";
import { Navbar } from "@/components/shared/Navbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { AuthenticatedShell } from "@/components/workspace/AuthenticatedShell";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import {
  getEventDetailNavigation,
  getEventPublicStatusLabel,
  getEventTemporalState,
  hasEventFlyer,
} from "@/lib/event-detail";
import {
  formatCurrencyArs,
  formatEditorialDateShortEsAr,
  formatLongDateEsAr,
  formatTimeRange24h,
} from "@/lib/formatters";
import { getProjectOpportunityState } from "@/lib/musician-event-board";
import {
  buildEventDetailForViewer,
  getOperationalEventDetailForRender,
} from "@/lib/public-detail-data";
import { formatArs, formatTicketPrice, getTicketPriceInfo } from "@/lib/ticket-price";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Divide un título corto/medio para destacar la última palabra sobre paper-red.webp
 * sin forzar recortes ni saltos incómodos en títulos largos.
 */
function splitEditorialHeadline(title: string): { prefix: string; accent: string } | null {
  const normalized = title.trim().replace(/\s+/g, " ");
  if (normalized.length === 0 || normalized.length > 36) return null;

  const words = normalized.split(" ");
  if (words.length < 2) return null;

  const accent = words[words.length - 1];
  if (accent.length > 14) return null;

  return {
    prefix: words.slice(0, -1).join(" "),
    accent,
  };
}

function getLineupGridClass(count: number, hasAside: boolean) {
  if (count === 1) {
    return "grid grid-cols-1 gap-4 sm:max-w-[26rem]";
  }
  if (count === 2) {
    return hasAside
      ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
      : "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:max-w-[54rem]";
  }
  return hasAside
    ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
    : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";
}

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = await getOperationalEventDetailForRender(id);
  if (!event) return { title: "Evento no encontrado - Arma tu pogo" };
  return {
    title: `${event.titulo} - Arma tu pogo`,
    description: event.descripcion || "Detalles del recital en Arma tu pogo",
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const [rawEvent, user] = await Promise.all([
    getOperationalEventDetailForRender(id),
    getCurrentUser(),
  ]);

  if (!rawEvent) notFound();

  const { event, acceptsApplications, isOwner, operational } = buildEventDetailForViewer(
    rawEvent,
    user ? { id: user.id, rol: user.rol } : null
  );

  const musicianContext =
    user?.rol === "MUSICO" ? await getMusicianEventContext(event.id) : null;

  const projectsWithState =
    musicianContext?.projects.map((project) => ({
      ...project,
      state: getProjectOpportunityState({
        projectId: project.id,
        postulations: musicianContext.postulations,
        contracts: musicianContext.contracts,
      }),
    })) ?? [];

  const temporalState = getEventTemporalState({
    startsAt: event.startsAt,
    endsAt: event.endsAt,
  });
  const statusLabel = getEventPublicStatusLabel({
    status: event.estado,
    temporalState,
  });

  const formattedDate = formatLongDateEsAr(event.startsAt, { includeYear: true });
  const editorialDateShort = formatEditorialDateShortEsAr(event.startsAt);
  const timeRange = formatTimeRange24h(event.startsAt, event.endsAt);

  const ticketInfo = getTicketPriceInfo(event.entradas);
  const ticketChipText =
    ticketInfo.status === "FREE"
      ? "GRATIS"
      : ticketInfo.status === "PAID"
        ? `${ticketInfo.isFrom ? "Desde " : ""}${formatArs(ticketInfo.amount)}`
        : formatTicketPrice(event.entradas).toUpperCase();
  const ticketNote =
    ticketInfo.status === "FREE"
      ? "Entrada gratuita · No requiere compra online."
      : ticketInfo.status === "PAID"
        ? "Precio informativo · No existe compra online en la plataforma."
        : "Precio informativo a confirmar con la organización · Sin compra online.";

  const operationalCache =
    operational?.cacheOfrecido && Number(operational.cacheOfrecido.toString()) > 0
      ? formatCurrencyArs(operational.cacheOfrecido as number | string | { toString(): string })
      : null;
  const occupancyPct =
    operational && operational.cuposTotales > 0
      ? Math.min(100, Math.round((operational.cuposOcupados / operational.cuposTotales) * 100))
      : 0;
  const availableSlotsText = operational
    ? operational.cuposDisponibles > 0
      ? `${operational.cuposDisponibles} ${
          operational.cuposDisponibles === 1 ? "cupo disponible" : "cupos disponibles"
        }`
      : "Cupos completos"
    : null;

  const description = event.descripcion?.trim() || "";
  const headlineParts = splitEditorialHeadline(event.titulo);
  const cityLabel = event.ciudad?.trim();
  const kickerText = cityLabel ? `${cityLabel} · Recital` : "Cartelera · Recital";

  const showOperationalSidebar = Boolean(
    (user?.rol === "MUSICO" && musicianContext && operational) ||
      user?.rol === "ORGANIZADOR" ||
      (!user && acceptsApplications)
  );

  const isMusician = user?.rol === "MUSICO";

  const mainContent = (
    <main className="home-editorial-surface relative flex-1 overflow-x-clip">
      {/* Decoración periférica aprobada solo en desktop amplio */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-0 hidden h-[22rem] w-[72px] select-none overflow-hidden opacity-75 xl:block"
        style={{
          WebkitMaskImage:
            "linear-gradient(to left, black 0%, black 42%, transparent 94%), linear-gradient(to bottom, transparent 0%, black 16%, black 76%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to left, black 0%, black 42%, transparent 94%), linear-gradient(to bottom, transparent 0%, black 16%, black 76%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <Image
          src="/branding/editorial/editorial-edge.webp"
          alt=""
          width={160}
          height={520}
          className="h-full w-full scale-x-[-1] object-cover object-left"
        />
      </div>

      <div
        className={`${
          isMusician ? "atp-workspace-container" : "atp-editorial-container"
        } relative z-10 py-6 sm:py-8 md:py-10`}
      >
          {/* 1. Navegación discreta de retorno */}
          <nav aria-label="Volver a la cartelera" className="mb-5 sm:mb-6">
            <Link
              href="/events"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <AppIcon icon={ArrowLeft} size="sm" />
              <span>Volver a la cartelera</span>
            </Link>
          </nav>

          {/*
            Presentación principal del recital:
            - Mobile (<768px): orden DOM natural -> Título/Estado -> Fecha/Lugar/Precio -> Flyer completo -> Descripción
            - Desktop (md+): 2 columnas -> Flyer 34% a la izquierda (row-span-3), Info + Precio + Descripción a la derecha
          */}
          <header className="grid grid-cols-1 gap-6 border-b border-border-subtle/80 pb-8 md:grid-cols-[minmax(16.5rem,34%)_minmax(0,1fr)] md:grid-rows-[auto_auto_1fr] md:items-start md:gap-x-8 md:gap-y-6 lg:gap-x-10 xl:gap-x-12 md:pb-10">
            {/* Bloque 1: Kicker + Estado + Título + Compartir */}
            <div className="min-w-0 md:col-start-2 md:row-start-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="atp-kicker">{kickerText}</p>
                  <StatusBadge status={statusLabel} />
                </div>
                <ShareEventButton eventId={event.id} eventTitle={event.titulo} />
              </div>

              <h1 className="font-editorial-display mt-3 overflow-visible break-words text-[2.45rem] font-extrabold leading-[0.94] tracking-[-0.015em] text-foreground uppercase italic sm:text-[3.35rem] lg:text-[4.15rem]">
                {headlineParts ? (
                  <>
                    <span>{headlineParts.prefix} </span>
                    <span className="relative inline-block px-2.5 py-0.5 text-ink-dark sm:px-3.5">
                      <Image
                        src="/branding/editorial/paper-red.webp"
                        alt=""
                        fill
                        sizes="(max-width: 768px) 180px, 280px"
                        aria-hidden="true"
                        className="pointer-events-none -z-10 select-none object-fill"
                      />
                      <span className="relative z-10 pr-1">{headlineParts.accent}</span>
                    </span>
                  </>
                ) : (
                  event.titulo
                )}
              </h1>
            </div>

            {/* Bloque 2: Metadatos clave + Precio protagonista ENTRADA GENERAL */}
            <div className="min-w-0 space-y-5 md:col-start-2 md:row-start-2">
              <dl className="grid grid-cols-1 gap-4 border-l-2 border-brand-red pl-4 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-4 sm:pl-5">
                <div className="flex items-start gap-2.5">
                  <AppIcon
                    icon={CalendarDays}
                    size="sm"
                    className="mt-1 shrink-0 text-signal-red"
                  />
                  <div className="min-w-0">
                    <dt className="atp-label">Fecha y horario</dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground sm:text-[0.9375rem]">
                      {formattedDate}
                    </dd>
                    <dd className="atp-mono mt-0.5 text-xs font-medium text-signal-red sm:text-sm">
                      {timeRange}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <AppIcon
                    icon={MapPin}
                    size="sm"
                    className="mt-1 shrink-0 text-muted-foreground"
                  />
                  <div className="min-w-0">
                    <dt className="atp-label">Lugar</dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground sm:text-[0.9375rem]">
                      {event.nombreLugar || "Lugar a confirmar"}
                    </dd>
                    <dd className="mt-0.5 text-xs leading-snug text-muted-foreground sm:text-sm">
                      {event.ubicacion}
                      {cityLabel ? ` · ${cityLabel}` : ""}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <AppIcon
                    icon={User}
                    size="sm"
                    className="mt-1 shrink-0 text-muted-foreground"
                  />
                  <div className="min-w-0">
                    <dt className="atp-label">Organiza</dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground sm:text-[0.9375rem]">
                      {event.organizador.nombre} {event.organizador.apellido}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Bloque protagonista: ENTRADA GENERAL */}
              <div className="flex flex-col gap-3 rounded-sm border border-border-subtle/90 bg-surface/90 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-5">
                <div className="min-w-0 space-y-1">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">
                    <AppIcon icon={Ticket} size="sm" className="text-signal-red" />
                    <span>Entrada general</span>
                  </p>
                  <p className="text-xs leading-relaxed text-subtle-foreground">
                    {ticketNote}
                  </p>
                </div>

                <span
                  aria-label={`Entrada general: ${ticketChipText}`}
                  className="atp-mono inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-xs bg-paper-light px-5 py-2.5 text-2xl font-bold leading-none tracking-[0.02em] text-ink-dark sm:self-center sm:text-[1.75rem]"
                >
                  {ticketChipText}
                </span>
              </div>
            </div>

            {/* Bloque 3: Flyer protagonista 4:5 (en mobile debajo de fecha/lugar/precio; en desktop columna izquierda) */}
            <div className="w-full max-w-[21rem] md:col-start-1 md:row-start-1 md:row-span-3 md:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0F0F0E]">
                <EditorialFlyerVisual
                  bannerUrl={hasEventFlyer(event.bannerUrl) ? event.bannerUrl : null}
                  titulo={event.titulo}
                  editorialDate={editorialDateShort}
                  prioritizeImage
                />
              </div>
            </div>

            {/* Bloque 4: Sobre el recital integrado en la columna derecha (solo si hay descripción real) */}
            {description && (
              <section
                aria-labelledby="event-description-title"
                className="min-w-0 border-t border-border-subtle/70 pt-5 md:col-start-2 md:row-start-3"
              >
                <p className="atp-kicker">Sobre la fecha</p>
                <h2
                  id="event-description-title"
                  className="atp-heading mt-1 text-[1.6rem] sm:text-[1.85rem]"
                >
                  Sobre el recital
                </h2>
                <p className="mt-2.5 max-w-[65ch] whitespace-pre-line text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
                  {description}
                </p>
              </section>
            )}
          </header>

          {/* Cuerpo inferior: Bandas confirmadas + Participación según usuario */}
          <div
            className={
              showOperationalSidebar
                ? "mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-12"
                : "mt-8 lg:mt-10"
            }
          >
            {/* Bandas confirmadas (sin duplicar ocupación ni exponer capacidad máxima al público) */}
            <section aria-labelledby="event-lineup-title" className="min-w-0">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border-subtle/80 pb-3.5">
                <div>
                  <p className="atp-kicker">Line-up</p>
                  <h2
                    id="event-lineup-title"
                    className="atp-heading mt-1.5 text-[1.75rem] sm:text-[2.15rem]"
                  >
                    Bandas confirmadas
                  </h2>
                </div>
                {event.contrataciones.length > 0 && (
                  <p className="atp-mono text-xs font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                    {event.contrataciones.length}{" "}
                    {event.contrataciones.length === 1 ? "artista confirmado" : "artistas confirmados"}
                  </p>
                )}
              </div>

              {event.contrataciones.length === 0 ? (
                <EmptyState
                  className="mx-0 mt-5 max-w-[34rem] py-7 text-left [&_.mb-3]:justify-start [&_.mt-5]:justify-start [&_p]:mx-0"
                  visual={
                    <Image
                      src="/branding/postulaciones-256.webp"
                      alt=""
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain"
                    />
                  }
                  title="Aún no hay bandas confirmadas"
                  description="El line-up se actualizará cuando existan artistas confirmados para esta fecha."
                />
              ) : (
                <ul
                  className={`mt-5 ${getLineupGridClass(
                    event.contrataciones.length,
                    showOperationalSidebar
                  )}`}
                >
                  {event.contrataciones.map((contract) => {
                    const project = contract.proyectoMusical;
                    return (
                      <li
                        key={project.id}
                        className="group grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-4 border-b border-border-subtle/70 pb-4 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:rounded-sm sm:border sm:border-border-subtle/80 sm:bg-surface/85 sm:p-3.5 sm:transition-colors sm:hover:border-border-control"
                      >
                        <Link
                          href={`/projects/${project.id}`}
                          aria-label={`Ver perfil de ${project.nombre}`}
                          className="relative block aspect-square w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0E0E0D]"
                        >
                          <EditorialProjectVisual
                            imagenUrl={project.imagenUrl}
                            nombre={project.nombre}
                          />
                        </Link>

                        <div className="flex min-w-0 flex-col gap-2">
                          <div className="min-w-0">
                            <p className="atp-mono truncate text-[0.7rem] font-semibold tracking-[0.07em] text-signal-red uppercase">
                              {project.genero}
                            </p>
                            <h3
                              className="mt-0.5 line-clamp-2 font-display text-[1.6rem] leading-[0.95] tracking-[0.02em] text-foreground uppercase sm:text-[1.85rem]"
                              title={project.nombre}
                            >
                              <Link
                                href={`/projects/${project.id}`}
                                className="transition-colors hover:text-signal-red"
                              >
                                {project.nombre}
                              </Link>
                            </h3>
                          </div>

                          <div>
                            <Link
                              href={`/projects/${project.id}`}
                              className="atp-button atp-button-secondary min-h-10 px-3 text-xs font-semibold sm:px-3.5"
                            >
                              <span>Ver perfil</span>
                              <AppIcon icon={ArrowRight} size="sm" />
                            </Link>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* Bloque lateral según rol y permisos (datos operativos solo para músicos y organizador propietario) */}
            {showOperationalSidebar && (
              <aside
                aria-labelledby="participation-section-title"
                className="rounded-sm border border-border-subtle bg-surface p-5 sm:p-6 lg:sticky lg:top-24"
              >
                {user?.rol === "MUSICO" && musicianContext && operational ? (
                  <>
                    <p className="atp-kicker">Convocatoria abierta</p>
                    <h2
                      id="participation-section-title"
                      className="atp-heading mt-1.5 text-[1.75rem] sm:text-[2rem]"
                    >
                      Participación musical
                    </h2>

                    <dl className="mt-4 space-y-4 border-y border-border-subtle/80 py-4">
                      {operationalCache && (
                        <div>
                          <dt className="atp-label">Caché ofrecido</dt>
                          <dd className="atp-mono mt-1 text-2xl font-bold tracking-[0.01em] text-foreground">
                            {operationalCache}
                          </dd>
                        </div>
                      )}

                      <div className={operationalCache ? "border-t border-border-subtle/60 pt-3.5" : ""}>
                        <div className="flex items-baseline justify-between gap-2">
                          <dt className="atp-label">Cupos del line-up</dt>
                          <dd className="atp-mono text-sm font-bold text-foreground">
                            {operational.cuposOcupados} / {operational.cuposTotales}
                          </dd>
                        </div>
                        <div
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-full overflow-hidden rounded-xs bg-surface-elevated"
                        >
                          <div
                            className={
                              operational.cuposDisponibles === 0
                                ? "h-full bg-success-text transition-all"
                                : "h-full bg-signal-red transition-all"
                            }
                            style={{ width: `${occupancyPct}%` }}
                          />
                        </div>
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {availableSlotsText}
                        </p>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <EventParticipationPanel
                        eventId={event.id}
                        eventTitle={event.titulo}
                        projects={projectsWithState}
                        disabledReason={operational.applicationDisabledReason}
                        embedded
                      />
                    </div>
                  </>
                ) : user?.rol === "ORGANIZADOR" ? (
                  <>
                    <p className="atp-kicker">Gestión de organizador</p>
                    <h2
                      id="participation-section-title"
                      className="atp-heading mt-1.5 text-[1.75rem] sm:text-[2rem]"
                    >
                      {isOwner ? "Tu fecha publicada" : "Panel de organizador"}
                    </h2>

                    {isOwner && operational && (
                      <dl className="mt-4 space-y-3.5 border-y border-border-subtle/80 py-4">
                        {operationalCache && (
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="atp-label">Caché ofrecido</dt>
                            <dd className="atp-mono text-base font-bold text-foreground">
                              {operationalCache}
                            </dd>
                          </div>
                        )}
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="atp-label">Cupos confirmados</dt>
                            <dd className="atp-mono text-sm font-bold text-foreground">
                              {operational.cuposOcupados} / {operational.cuposTotales}
                            </dd>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {availableSlotsText}
                          </p>
                        </div>
                      </dl>
                    )}

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {isOwner
                        ? "Gestioná postulaciones, contrataciones y edición de esta fecha desde tu panel."
                        : "Gestioná tus propios eventos y postulaciones desde tu panel de organizador."}
                    </p>
                    <Link
                      href="/dashboard/organizer"
                      className="atp-button atp-button-secondary mt-4 w-full text-sm font-semibold"
                    >
                      <span>Ir a mi perfil</span>
                      <AppIcon icon={ArrowRight} size="sm" />
                    </Link>
                  </>
                ) : (
                  /* Visitante sin sesión: convocatoria compacta SIN caché ni capacidad */
                  <>
                    <p className="atp-kicker">Para bandas y solistas</p>
                    <h2
                      id="participation-section-title"
                      className="atp-heading mt-1.5 text-[1.6rem] sm:text-[1.85rem]"
                    >
                      ¿Querés tocar en esta fecha?
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      Esta fecha recibe postulaciones de proyectos musicales. Iniciá sesión con tu
                      cuenta de músico para conocer las condiciones y postular tu banda.
                    </p>
                    <Link
                      href="/auth/login"
                      className="atp-button atp-button-primary mt-5 w-full text-sm font-bold"
                    >
                      <span>Iniciar sesión para postularte</span>
                      <AppIcon icon={ArrowRight} size="sm" />
                    </Link>
                  </>
                )}
              </aside>
            )}
          </div>
        </div>
      </main>
  );

  if (isMusician && user) {
    return (
      <AuthenticatedShell
        role={user.rol}
        user={{ name: `${user.nombre} ${user.apellido}`, email: user.email }}
        sectionTitle="Detalle del recital"
      >
        {mainContent}
      </AuthenticatedShell>
    );
  }

  return (
    <div className="atp-page flex min-h-screen flex-col bg-canvas">
      <Navbar {...getEventDetailNavigation(user?.rol ?? null)} />
      {mainContent}
      <Footer variant="compact" container="editorial" />
    </div>
  );
}
