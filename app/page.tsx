import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Handshake,
  MapPin,
  Search,
  Star,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { EmptyState } from "@/components/shared/EmptyState";
import { AppIcon } from "@/components/shared/Icon";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { getPaginatedPublicEvents } from "@/app/actions/events";
import { EventCard } from "@/components/events/EventCard";

interface HomeProps {
  searchParams: Promise<{
    search?: string | string[];
    city?: string | string[];
    page?: string | string[];
  }>;
}

const HOW_IT_WORKS_PILLARS = [
  {
    icon: Calendar,
    title: "Encontrá recitales",
    description: "Descubrí la cartelera local.",
  },
  {
    icon: Users,
    title: "Conectá con bandas",
    description: "Conocé proyectos de la escena.",
  },
  {
    icon: Handshake,
    title: "Organizá eventos",
    description: "Publicá fechas y contratá músicos.",
  },
  {
    icon: Star,
    title: "Construí reputación",
    description: "Valoraciones reales de la comunidad.",
  },
] as const;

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
  const search = query.toString();
  return `${search ? `/?${search}` : "/"}#cartelera`;
}

function getEventGridClass(count: number) {
  if (count === 1) {
    return "grid grid-cols-1 max-w-[40rem]";
  }
  if (count === 2) {
    return "grid grid-cols-1 gap-7 sm:grid-cols-2 max-w-[48rem]";
  }
  if (count === 3) {
    return "grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 max-w-[74rem]";
  }
  return "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
}

export default async function Home({ searchParams }: HomeProps) {
  const [params, user] = await Promise.all([searchParams, getCurrentUser()]);
  const dashboardHref =
    user?.rol === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";
  const filters = {
    search: firstParam(params.search),
    city: firstParam(params.city),
  };
  const hasFilters = Boolean(filters.search || filters.city);
  const { events, totalPages, currentPage } = await getPaginatedPublicEvents({
    ...filters,
    page: parsePage(firstParam(params.page)),
  });
  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <div className="atp-page home-editorial-surface flex min-h-screen flex-col text-foreground">
      <Navbar />

      <main className="relative flex-1 overflow-x-clip">
        {/* Peripheral torn-poster edge — left Hero frame (wide desktop only) */}
        <div
          aria-hidden="true"
          className="home-edge-fade-bottom pointer-events-none absolute left-0 top-0 z-20 hidden h-[34rem] w-12 overflow-hidden xl:block 2xl:w-16"
        >
          <Image
            src="/branding/editorial/editorial-edge.webp"
            alt=""
            width={253}
            height={1400}
            className="h-full w-full object-cover object-left opacity-95"
          />
        </div>

        {/* Hero Editorial + Integrated Search & Pillars */}
        <section className="relative overflow-x-clip">
          {/* Provisional atmospheric concert photography — replaceable via public/branding/home-hero.optimized.webp */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src="/branding/home-hero.optimized.webp"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[68%_24%] sm:object-[74%_30%] lg:object-[78%_34%]"
            />
            <div className="home-hero-scrim absolute inset-0" />
          </div>

          <div className="atp-editorial-container relative z-10 pb-5 pt-7 sm:pb-6 sm:pt-9 lg:pb-6 lg:pt-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.24em] text-signal-red uppercase sm:text-[0.8125rem]">
                Rosario · Escena independiente
              </p>

              <h1 className="font-editorial-display mt-2.5 overflow-visible text-[clamp(3.15rem,12vw,6.6rem)] leading-[0.88] tracking-[-0.015em] text-foreground sm:text-[clamp(4.1rem,7.6vw,6.6rem)]">
                <span className="inline-block pr-1">¿Cuál es tu</span>{" "}
                <br />
                <span className="inline-flex flex-wrap items-center gap-x-3 sm:gap-x-4">
                  <span className="pr-1">próximo</span>{" "}
                  <span className="relative inline-block px-[0.26em] py-[0.04em] text-ink-dark">
                    <Image
                      src="/branding/editorial/paper-red.webp"
                      alt=""
                      aria-hidden="true"
                      width={900}
                      height={201}
                      priority
                      className="pointer-events-none absolute -inset-x-[0.14em] -inset-y-[0.04em] h-[calc(100%+0.08em)] w-[calc(100%+0.28em)] max-w-none object-fill"
                    />
                    <span className="relative z-10 pr-1">pogo?</span>
                  </span>
                </span>
              </h1>

              <p className="mt-4 max-w-[35rem] border-l-[3px] border-brand-red pl-4 text-[0.9375rem] leading-[1.5] text-foreground/95 sm:mt-5 sm:text-base">
                Descubrí recitales, fechas y festivales de la escena independiente. Conectá con
                bandas y organizadores, sumate a la movida y explorá eventos cerca tuyo.
              </p>
            </div>

            {/* Integrated Search Bar */}
            <form
              method="GET"
              aria-label="Buscar recitales"
              className="mt-6 flex flex-col gap-2.5 md:mt-7 md:flex-row md:items-stretch"
            >
              <div className="flex flex-1 flex-col overflow-hidden rounded-sm border border-border-control/90 bg-canvas/85 transition-colors focus-within:border-signal-red sm:flex-row sm:items-stretch">
                <div className="relative flex flex-1 items-center">
                  <label className="sr-only" htmlFor="home-search">
                    Evento, banda o lugar
                  </label>
                  <Search
                    size={21}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
                  />
                  <input
                    id="home-search"
                    type="search"
                    name="search"
                    defaultValue={filters.search || ""}
                    placeholder="Banda, evento o lugar"
                    className="min-h-[3.25rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.75rem] md:text-base"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="h-px bg-border-subtle sm:my-3 sm:h-auto sm:w-px"
                />

                <div className="relative flex items-center sm:w-56 md:w-68 lg:w-76">
                  <label className="sr-only" htmlFor="home-city">
                    Ciudad
                  </label>
                  <MapPin
                    size={21}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
                  />
                  <input
                    id="home-city"
                    type="search"
                    name="city"
                    defaultValue={filters.city || ""}
                    placeholder="Ciudad"
                    className="min-h-[3.25rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.75rem] md:text-base"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="atp-button atp-button-primary min-h-[3.25rem] whitespace-nowrap px-7 text-[0.9375rem] font-bold md:min-h-[3.75rem] md:px-9 md:text-base"
              >
                <span>Buscar fechas</span>
                <AppIcon icon={ArrowRight} size="md" />
              </button>
            </form>

            {/* Franja ¿Cómo funciona? — integrada orgánicamente a la composición del Hero */}
            <div
              id="como-funciona"
              aria-label="Cómo funciona Arma tu pogo"
              className="mt-5 scroll-mt-20 pt-2 sm:mt-6"
            >
              <ul className="grid grid-cols-1 divide-y divide-border-subtle/50 min-[350px]:grid-cols-2 min-[350px]:gap-x-4 min-[350px]:gap-y-3.5 min-[350px]:divide-y-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-border-subtle/60">
                {HOW_IT_WORKS_PILLARS.map((pillar, index) => {
                  const PillarIcon = pillar.icon;
                  return (
                    <li
                      key={pillar.title}
                      className={`flex items-start gap-2.5 py-3 min-[350px]:py-1 sm:gap-3.5 sm:px-5 sm:py-2.5 lg:py-1 ${
                        index === 0 ? "sm:pl-0 lg:pl-0" : ""
                      } ${index === HOW_IT_WORKS_PILLARS.length - 1 ? "lg:pr-0" : ""}`}
                    >
                      <PillarIcon
                        size={30}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="mt-0.5 h-6 w-6 shrink-0 text-foreground/90 sm:h-[30px] sm:w-[30px]"
                      />
                      <div className="min-w-0">
                        <h2 className="text-[0.875rem] font-semibold leading-snug text-foreground sm:text-[0.9375rem]">
                          {pillar.title}
                        </h2>
                        <p className="mt-0.5 text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]">
                          {pillar.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* Próximas fechas */}
        <section
          id="cartelera"
          aria-labelledby="events-heading"
          className="relative scroll-mt-20 pb-10 pt-5 sm:pb-12 sm:pt-6 lg:pb-14 lg:pt-7"
        >
          {/* Peripheral torn-poster edge — right Cartelera accent (mirrored, wide desktop only) */}
          <div
            aria-hidden="true"
            className="home-edge-fade-top pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[22rem] w-10 overflow-hidden xl:block 2xl:w-14"
          >
            <Image
              src="/branding/editorial/editorial-edge.webp"
              alt=""
              width={253}
              height={1400}
              className="h-full w-full -scale-x-100 object-cover object-left opacity-85"
            />
          </div>

          <div className="atp-editorial-container relative z-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-2.5 sm:mb-7 sm:gap-4">
              <div className="relative inline-block px-4 py-2 sm:px-8 sm:py-3.5">
                <Image
                  src="/branding/editorial/paper-cream.webp"
                  alt=""
                  aria-hidden="true"
                  width={1000}
                  height={222}
                  className="pointer-events-none absolute inset-0 h-full w-full object-fill"
                />
                <div className="relative z-10">
                  <h2
                    id="events-heading"
                    className="font-editorial-display overflow-visible pr-1 text-[clamp(1.75rem,7.2vw,3.35rem)] leading-none tracking-[-0.01em] text-ink-dark sm:text-[clamp(2.2rem,4.6vw,3.35rem)]"
                  >
                    Próximas fechas
                    <span className="sr-only"> — Cartelera de recitales</span>
                  </h2>
                  <span
                    aria-hidden="true"
                    className="mt-1 block h-[3px] w-[92%] rounded-full bg-brand-red"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {hasFilters && (
                  <Link
                    href="/#cartelera"
                    className="text-sm font-semibold text-signal-red transition-colors hover:text-signal-red-hover hover:underline"
                  >
                    Limpiar búsqueda
                  </Link>
                )}
                <Link
                  href="/events"
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border-b border-border-control pb-1 text-sm font-semibold text-foreground transition-colors hover:border-signal-red hover:text-signal-red sm:gap-2 sm:text-base"
                >
                  <span className="sm:hidden">Ver todas</span>
                  <span className="hidden sm:inline">Ver toda la cartelera</span>
                  <AppIcon icon={ArrowRight} size="sm" className="text-signal-red sm:hidden" />
                  <AppIcon icon={ArrowRight} size="md" className="hidden text-signal-red sm:block" />
                </Link>
              </div>
            </div>

            {events.length === 0 ? (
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
                title="No encontramos fechas"
                description={
                  hasFilters
                    ? "Probá con otra banda, evento, lugar o ciudad. También podés volver a la cartelera completa."
                    : "Todavía no hay recitales publicados para mostrar. Explorá las bandas activas o volvé pronto."
                }
                action={
                  hasFilters ? (
                    <Link href="/#cartelera" className="atp-button atp-button-secondary text-sm">
                      Limpiar búsqueda
                    </Link>
                  ) : (
                    <Link href="/projects" className="atp-button atp-button-secondary text-sm">
                      Explorar bandas y proyectos
                    </Link>
                  )
                }
              />
            ) : (
              <>
                <div className={getEventGridClass(events.length)}>
                  {events.map((event, index) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      variant={events.length === 1 ? "editorial-featured" : "editorial-poster"}
                      prioritizeImage={index === 0}
                    />
                  ))}
                </div>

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
              </>
            )}
          </div>
        </section>
      </main>

      <Footer
        variant="editorial"
        isAuthenticated={Boolean(user)}
        dashboardHref={user ? dashboardHref : undefined}
      />
    </div>
  );
}
