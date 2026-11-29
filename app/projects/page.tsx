import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Music, Search, X } from "lucide-react";
import { getDirectoryProjectsForViewer } from "@/app/actions/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { EmptyState } from "@/components/shared/EmptyState";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";
import { Navbar } from "@/components/shared/Navbar";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";

interface ProjectsPageProps {
  searchParams: Promise<{
    search?: string | string[];
    genre?: string | string[];
    city?: string | string[];
  }>;
}

export const metadata = {
  title: "Bandas y Proyectos Musicales - Arma tu pogo",
  description:
    "Conocé bandas, solistas y proyectos musicales independientes de Rosario y Gran Rosario.",
};

function firstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function getDirectoryGridClass(count: number) {
  if (count === 1) {
    return "grid grid-cols-1 gap-4 sm:max-w-[18.5rem]";
  }
  if (count === 2) {
    return "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 sm:max-w-[39rem]";
  }
  if (count === 3) {
    return "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:max-w-[60rem]";
  }
  return "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4";
}

function formatProjectsSummary(count: number) {
  return `${count} ${count === 1 ? "proyecto encontrado" : "proyectos encontrados"}`;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const [params, user] = await Promise.all([searchParams, getCurrentUser()]);
  const filters = {
    search: firstParam(params.search),
    genre: firstParam(params.genre),
    city: firstParam(params.city),
  };
  const hasFilters = Boolean(filters.search || filters.genre || filters.city);
  const isOrganizer = user?.rol === "ORGANIZADOR";
  const dashboardHref =
    user?.rol === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";
  const projects = await getDirectoryProjectsForViewer(
    filters,
    user ? { id: user.id, rol: user.rol } : null
  );

  return (
    <div className="atp-page home-editorial-surface flex min-h-screen flex-col text-foreground">
      <Navbar variant={isOrganizer ? "dashboard" : "public"} />

      <main className="relative flex-1 overflow-x-clip">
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

        <div className="atp-editorial-container relative z-10 pb-12 pt-7 sm:pb-14 sm:pt-9 lg:pb-16 lg:pt-10">
          {/* Compact Editorial Header */}
          <header className="mb-6 sm:mb-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-signal-red uppercase">
              Rosario · La escena independiente
            </p>

            <h1 className="font-editorial-display mt-2.5 overflow-visible text-[clamp(2.35rem,9.5vw,4.35rem)] leading-[0.9] tracking-[-0.015em] text-foreground">
              <span className="inline-block pr-1.5">Bandas y</span>{" "}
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
                <span className="relative z-10 pr-1">proyectos</span>
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Conocé bandas, solistas y proyectos musicales de la escena independiente. Explorá
              propuestas y descubrí artistas para tus próximas fechas.
            </p>
          </header>

          {/* Unified Editorial Search Bar */}
          <div className="mb-6 sm:mb-7">
            <form
              method="GET"
              action="/projects"
              aria-label="Buscar artistas"
              className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch"
            >
              <div className="flex flex-1 flex-col overflow-hidden rounded-sm border border-border-control/90 bg-canvas/90 transition-colors focus-within:border-signal-red md:flex-row md:items-stretch">
                <div className="relative flex items-center md:w-[45%] md:shrink-0">
                  <label className="sr-only" htmlFor="projects-search">
                    Nombre o descripción
                  </label>
                  <Search
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
                  />
                  <input
                    id="projects-search"
                    type="search"
                    name="search"
                    defaultValue={filters.search || ""}
                    placeholder="Nombre o descripción"
                    className="min-h-[3.125rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.5rem] md:text-base"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="h-px bg-border-subtle md:my-3 md:h-auto md:w-px"
                />

                <div className="relative flex items-center md:w-[30%] md:shrink-0">
                  <label className="sr-only" htmlFor="projects-genre">
                    Género musical
                  </label>
                  <Music
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
                  />
                  <input
                    id="projects-genre"
                    type="search"
                    name="genre"
                    defaultValue={filters.genre || ""}
                    placeholder="Género (rock, indie...)"
                    className="min-h-[3.125rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.5rem] md:text-base"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="h-px bg-border-subtle md:my-3 md:h-auto md:w-px"
                />

                <div className="relative flex items-center md:w-[25%] md:flex-1">
                  <label className="sr-only" htmlFor="projects-city">
                    Ciudad
                  </label>
                  <MapPin
                    size={20}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
                  />
                  <input
                    id="projects-city"
                    type="search"
                    name="city"
                    defaultValue={filters.city || ""}
                    placeholder="Ciudad"
                    className="min-h-[3.125rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.5rem] md:text-base"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="atp-button atp-button-primary min-h-[3.125rem] whitespace-nowrap px-7 text-[0.9375rem] font-bold md:min-h-[3.5rem] md:px-8 md:text-base"
              >
                <span>Buscar artistas</span>
                <AppIcon icon={ArrowRight} size="md" />
              </button>
            </form>

            {hasFilters && (
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                <span>
                  Filtros activos:
                  {filters.search ? (
                    <strong className="ml-1.5 font-semibold text-foreground">
                      &ldquo;{filters.search}&rdquo;
                    </strong>
                  ) : null}
                  {filters.genre ? (
                    <strong className="ml-1.5 font-semibold text-foreground">
                      {filters.genre}
                    </strong>
                  ) : null}
                  {filters.city ? (
                    <strong className="ml-1.5 font-semibold text-foreground">
                      {filters.city}
                    </strong>
                  ) : null}
                </span>

                <Link
                  href="/projects"
                  className="inline-flex min-h-9 items-center gap-1 font-semibold text-signal-red transition-colors hover:text-signal-red-hover hover:underline"
                >
                  <AppIcon icon={X} size="sm" />
                  <span>Limpiar filtros</span>
                </Link>
              </div>
            )}
          </div>

          {projects.length > 0 && (
            <p className="atp-mono mb-5 text-xs font-medium tracking-[0.04em] text-subtle-foreground uppercase">
              {formatProjectsSummary(projects.length)}
            </p>
          )}

          {/* Editorial Artist Directory */}
          {projects.length === 0 ? (
            <EmptyState
              className="mx-0 max-w-[34rem] text-left [&_.mb-3]:justify-start [&_.mt-5]:justify-start [&_p]:mx-0"
              visual={
                <Image
                  src="/branding/postulaciones-256.webp"
                  alt=""
                  width={64}
                  height={64}
                  className="h-16 w-16 object-contain"
                />
              }
              title={
                hasFilters
                  ? "No encontramos artistas con esos filtros"
                  : "Todavía no hay proyectos publicados"
              }
              description={
                hasFilters
                  ? "Probá con otro nombre, género o ciudad, o limpiá los filtros para ver todo el directorio."
                  : "Cuando los músicos registren sus bandas y proyectos activos van a aparecer acá."
              }
              action={
                hasFilters ? (
                  <Link href="/projects" className="atp-button atp-button-secondary text-sm">
                    Limpiar filtros
                  </Link>
                ) : (
                  <Link href="/events" className="atp-button atp-button-secondary text-sm">
                    Ver cartelera de recitales
                  </Link>
                )
              }
            />
          ) : (
            <div className={getDirectoryGridClass(projects.length)}>
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="editorial"
                  prioritizeImage={index < 3}
                  showCache={project.showCache}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer
        variant={isOrganizer ? "compact" : "editorial"}
        isAuthenticated={Boolean(user)}
        dashboardHref={user ? dashboardHref : undefined}
      />
    </div>
  );
}
