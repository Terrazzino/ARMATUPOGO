import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  getPaginatedMusicianEvents,
  getPaginatedPublicEvents,
} from "@/app/actions/events";
import { EventCard } from "@/components/events/EventCard";
import { EventSearchBar } from "@/components/events/EventSearchBar";
import { MusicianEventCard } from "@/components/events/MusicianEventCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";
import { Navbar } from "@/components/shared/Navbar";
import { AuthenticatedShell } from "@/components/workspace/AuthenticatedShell";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";

interface EventsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    city?: string | string[];
    page?: string | string[];
  }>;
}

export const metadata = {
  title: "Cartelera de Recitales - Arma tu pogo",
  description:
    "Explorá los próximos recitales, fechas y oportunidades en vivo de la escena independiente.",
};

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function parsePage(value?: string) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function getPageItems(currentPage: number, totalPages: number): Array<number | "ellipsis"> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const validPages = [...pages]
    .filter((page) => page > 0 && page <= totalPages)
    .sort((a, b) => a - b);
  const items: Array<number | "ellipsis"> = [];

  validPages.forEach((page, index) => {
    if (index > 0 && page - validPages[index - 1] > 1) items.push("ellipsis");
    items.push(page);
  });
  return items;
}

function getPageHref(page: number, filters: { search?: string; city?: string }) {
  const query = new URLSearchParams();
  if (filters.search) query.set("search", filters.search);
  if (filters.city) query.set("city", filters.city);
  if (page > 1) query.set("page", String(page));
  return query.size > 0 ? `/events?${query.toString()}` : "/events";
}

function getPosterWallGridClass(count: number) {
  if (count === 1) {
    return "grid grid-cols-1 sm:max-w-[22rem]";
  }
  if (count === 2) {
    return "grid grid-cols-1 gap-7 sm:grid-cols-2 sm:max-w-[46rem]";
  }
  if (count === 3) {
    return "grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-[70rem]";
  }
  return "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
}

function formatResultsSummary(totalCount: number, currentPage: number, totalPages: number, hasFilters: boolean) {
  const noun = totalCount === 1 ? "fecha" : "fechas";
  if (totalPages > 1) {
    return `${totalCount} ${noun} · Página ${currentPage} de ${totalPages}`;
  }
  if (hasFilters) {
    return `${totalCount} ${totalCount === 1 ? "fecha encontrada" : "fechas encontradas"}`;
  }
  return `${totalCount} ${totalCount === 1 ? "fecha publicada" : "fechas publicadas"}`;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const [params, user] = await Promise.all([searchParams, getCurrentUser()]);
  const filters = {
    search: firstParam(params.search),
    city: firstParam(params.city),
    page: parsePage(firstParam(params.page)),
  };
  const hasFilters = Boolean(filters.search || filters.city);
  const isMusician = user?.rol === "MUSICO";
  const musicianBoard = isMusician ? await getPaginatedMusicianEvents(filters) : null;
  const publicBoard = musicianBoard ? null : await getPaginatedPublicEvents(filters);
  const totalCount = musicianBoard?.totalCount ?? publicBoard?.totalCount ?? 0;
  const currentPage = musicianBoard?.currentPage ?? publicBoard?.currentPage ?? 1;
  const totalPages = musicianBoard?.totalPages ?? publicBoard?.totalPages ?? 0;
  const pageItems = getPageItems(currentPage, totalPages);

  const mainContent = (
    <main
      id="cartelera"
      className={`relative flex-1 scroll-mt-20 overflow-x-clip text-foreground ${
        isMusician ? "home-editorial-surface" : ""
      }`}
    >
      {/* Peripheral torn-poster edge on wide desktop */}
      <div
        aria-hidden="true"
        className="home-edge-fade-bottom pointer-events-none absolute right-0 top-0 z-0 hidden h-[26rem] w-10 overflow-hidden xl:block 2xl:w-14"
      >
        <Image
          src="/branding/editorial/editorial-edge.webp"
          alt=""
          width={253}
          height={1400}
          className="h-full w-full -scale-x-100 object-cover object-left opacity-80"
        />
      </div>

      <div
        className={`${
          isMusician ? "atp-workspace-container" : "atp-editorial-container"
        } relative z-10 pb-12 pt-7 sm:pb-14 sm:pt-9 lg:pb-16 lg:pt-10`}
      >
          {/* Compact Editorial Header */}
          <header className="mb-6 sm:mb-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-signal-red uppercase">
              {isMusician
                ? "Rosario y Gran Rosario · Oportunidades para músicos"
                : "Rosario y Gran Rosario · Escena independiente"}
            </p>

            <h1 className="font-editorial-display mt-2.5 overflow-visible text-[clamp(2.35rem,9.5vw,4.35rem)] leading-[0.9] tracking-[-0.015em] text-foreground">
              <span className="inline-block pr-1.5">Cartelera de</span>{" "}
              <span className="relative inline-block px-[0.22em] py-[0.04em] text-ink-dark">
                <Image
                  src="/branding/editorial/paper-red.webp"
                  alt=""
                  aria-hidden="true"
                  width={900}
                  height={201}
                  priority
                  className="pointer-events-none absolute -inset-x-[0.1em] -inset-y-[0.04em] h-[calc(100%+0.08em)] w-[calc(100%+0.2em)] max-w-none object-fill"
                />
                <span className="relative z-10 pr-1">recitales</span>
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {isMusician
                ? "Encontrá fechas disponibles, revisá las condiciones de convocatoria y postulá tus proyectos musicales."
                : "Explorá próximas fechas, salas y propuestas en vivo de la escena independiente."}
            </p>
          </header>

          {/* Integrated Search Bar */}
          <EventSearchBar
            search={filters.search}
            city={filters.city}
            action="/events"
            clearHref="/events"
            idPrefix="events"
            className="mb-6 sm:mb-7"
          />

          {totalCount > 0 && (
            <p className="atp-mono mb-5 text-xs font-medium tracking-[0.04em] text-subtle-foreground uppercase">
              {formatResultsSummary(totalCount, currentPage, totalPages, hasFilters)}
            </p>
          )}

          {/* Musician notice when no active musical projects */}
          {musicianBoard && musicianBoard.projects.length === 0 && (
            <div className="mb-8 flex flex-col gap-3 rounded-sm border border-warning-border bg-warning-bg/70 p-4 text-sm text-foreground sm:flex-row sm:items-center sm:justify-between">
              <p className="leading-relaxed">
                Necesitás registrar y mantener activo al menos un proyecto musical antes de
                postularte a una fecha.
              </p>
              <Link
                href="/dashboard/musician"
                className="atp-button atp-button-secondary shrink-0 text-sm"
              >
                Ir a mis proyectos
              </Link>
            </div>
          )}

          {/* Poster Wall */}
          {musicianBoard ? (
            musicianBoard.events.length === 0 ? (
              <EmptyBoard hasFilters={hasFilters} />
            ) : (
              <div className={getPosterWallGridClass(musicianBoard.events.length)}>
                {musicianBoard.events.map((event, index) => (
                  <MusicianEventCard
                    key={event.id}
                    event={event}
                    projects={musicianBoard.projects}
                    prioritizeImage={index === 0}
                  />
                ))}
              </div>
            )
          ) : publicBoard && publicBoard.events.length > 0 ? (
            <div className={getPosterWallGridClass(publicBoard.events.length)}>
              {publicBoard.events.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  variant="editorial-poster"
                  prioritizeImage={index === 0}
                />
              ))}
            </div>
          ) : (
            <EmptyBoard hasFilters={hasFilters} />
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Páginas de la cartelera"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              {currentPage > 1 ? (
                <Link
                  href={getPageHref(currentPage - 1, filters)}
                  aria-label="Ir a la página anterior"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-control bg-surface px-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                >
                  <AppIcon icon={ChevronLeft} size="sm" />
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  aria-label="No hay página anterior"
                  className="inline-flex min-h-11 min-w-11 cursor-not-allowed items-center justify-center rounded-sm border border-border-subtle bg-surface/50 px-2.5 text-sm text-disabled-foreground"
                >
                  <AppIcon icon={ChevronLeft} size="sm" />
                </span>
              )}

              {pageItems.map((item, index) =>
                item === "ellipsis" ? (
                  <span
                    key={`ellipsis-${index}`}
                    aria-hidden="true"
                    className="atp-mono inline-flex min-h-11 min-w-8 items-center justify-center text-sm text-subtle-foreground"
                  >
                    …
                  </span>
                ) : (
                  <Link
                    key={item}
                    href={getPageHref(item, filters)}
                    aria-label={`Ir a la página ${item}`}
                    aria-current={item === currentPage ? "page" : undefined}
                    className={`atp-mono inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border px-3 text-sm font-semibold transition-colors ${
                      item === currentPage
                        ? "border-primary-action bg-primary-action text-foreground"
                        : "border-border-control bg-surface text-foreground hover:bg-surface-hover"
                    }`}
                  >
                    {item}
                  </Link>
                )
              )}

              {currentPage < totalPages ? (
                <Link
                  href={getPageHref(currentPage + 1, filters)}
                  aria-label="Ir a la página siguiente"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-control bg-surface px-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover"
                >
                  <AppIcon icon={ChevronRight} size="sm" />
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  aria-label="No hay página siguiente"
                  className="inline-flex min-h-11 min-w-11 cursor-not-allowed items-center justify-center rounded-sm border border-border-subtle bg-surface/50 px-2.5 text-sm text-disabled-foreground"
                >
                  <AppIcon icon={ChevronRight} size="sm" />
                </span>
              )}
            </nav>
          )}
        </div>
      </main>
  );

  if (isMusician && user) {
    return (
      <AuthenticatedShell
        role={user.rol}
        user={{ name: `${user.nombre} ${user.apellido}`, email: user.email }}
        sectionTitle="Buscar fechas"
      >
        {mainContent}
      </AuthenticatedShell>
    );
  }

  return (
    <div className="atp-page home-editorial-surface flex min-h-screen flex-col text-foreground">
      <Navbar variant="public" />
      {mainContent}
      <Footer variant="compact" container="editorial" />
    </div>
  );
}

function EmptyBoard({ hasFilters }: { hasFilters: boolean }) {
  return (
    <EmptyState
      className="mx-0 max-w-[34rem] text-left [&_.mb-3]:justify-start [&_.mt-5]:justify-start [&_p]:mx-0"
      visual={
        <Image
          src="/branding/calendario-256.webp"
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 object-contain"
        />
      }
      title={hasFilters ? "No encontramos fechas con esos filtros" : "Todavía no hay recitales publicados"}
      description={
        hasFilters
          ? "Probá con otra banda, evento, lugar o ciudad, o limpiá los filtros para ver toda la cartelera."
          : "Cuando los organizadores publiquen próximas fechas van a aparecer acá. Mientras tanto, podés explorar las bandas activas."
      }
      action={
        hasFilters ? (
          <Link href="/events" className="atp-button atp-button-secondary text-sm">
            Limpiar filtros
          </Link>
        ) : (
          <Link href="/projects" className="atp-button atp-button-secondary text-sm">
            Explorar bandas y proyectos
          </Link>
        )
      }
    />
  );
}
