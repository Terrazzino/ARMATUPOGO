import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Disc3,
  ExternalLink,
  Globe,
  Headphones,
  MapPin,
  Music,
  Play,
  Radio,
} from "lucide-react";
import { getMyEvents } from "@/app/actions/events";
import { DeferredInviteModal } from "@/components/contracts/DeferredInviteModal";
import { EditorialProjectVisual } from "@/components/projects/ProjectCard";
import { RockHandIcon } from "@/components/ratings/RockHandRating";
import { RockStarIcon, RockStarRating } from "@/components/ratings/RockStarRating";
import { EmptyState } from "@/components/shared/EmptyState";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";
import { Navbar } from "@/components/shared/Navbar";
import { ShareButton } from "@/components/shared/ShareButton";
import { AuthenticatedShell } from "@/components/workspace/AuthenticatedShell";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { formatProjectCacheArs, type DecimalLike } from "@/lib/decimal";
import {
  buildProjectDetailForViewer,
  getOperationalProjectDetailForRender,
} from "@/lib/public-detail-data";
import {
  formatRatingScoreEsAr,
  getProjectReputationPresentation,
} from "@/lib/rating-presentation";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

type PlatformKind =
  | "spotify"
  | "youtube"
  | "instagram"
  | "bandcamp"
  | "soundcloud"
  | "applemusic"
  | "web";

interface ProjectLink {
  label: string;
  url: string;
  platform: PlatformKind;
}

function isSafeExternalUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function detectPlatform(urlString: string, fallback: PlatformKind = "web"): PlatformKind {
  try {
    const host = new URL(urlString).hostname.toLowerCase();
    if (host.includes("spotify.com") || host.includes("spoti.fi")) return "spotify";
    if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube";
    if (host.includes("instagram.com") || host.includes("instagr.am")) return "instagram";
    if (host.includes("bandcamp.com")) return "bandcamp";
    if (host.includes("soundcloud.com")) return "soundcloud";
    if (host.includes("music.apple.com")) return "applemusic";
  } catch {
    return fallback;
  }
  return fallback;
}

function externalLink(
  label: string,
  value?: string | null,
  preferredPlatform: PlatformKind = "web"
): ProjectLink | null {
  if (!value || !isSafeExternalUrl(value)) return null;
  return {
    label,
    url: value,
    platform: detectPlatform(value, preferredPlatform),
  };
}

function getCustomLinks(value: unknown): ProjectLink[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const candidate = item as { title?: unknown; label?: unknown; url?: unknown };
    if (typeof candidate.url !== "string" || !isSafeExternalUrl(candidate.url)) return [];
    const rawLabel =
      typeof candidate.title === "string"
        ? candidate.title
        : typeof candidate.label === "string"
          ? candidate.label
          : "Sitio web";
    return [
      {
        label: rawLabel.trim() || "Sitio web",
        url: candidate.url,
        platform: detectPlatform(candidate.url, "web"),
      },
    ];
  });
}

function getPlatformIcon(platform: PlatformKind) {
  switch (platform) {
    case "spotify":
      return Disc3;
    case "youtube":
      return Play;
    case "instagram":
      return Camera;
    case "bandcamp":
    case "applemusic":
      return Headphones;
    case "soundcloud":
      return Radio;
    default:
      return Globe;
  }
}

/**
 * Divide un nombre corto/medio de 2+ palabras para destacar la última palabra
 * sobre paper-red.webp sin forzar recortes en nombres de una sola palabra o muy largos.
 */
function splitEditorialName(name: string): { prefix: string; accent: string } | null {
  const normalized = name.trim().replace(/\s+/g, " ");
  if (normalized.length === 0 || normalized.length > 32) return null;

  const words = normalized.split(" ");
  if (words.length < 2) return null;

  const accent = words[words.length - 1];
  if (accent.length > 14) return null;

  return {
    prefix: words.slice(0, -1).join(" "),
    accent,
  };
}

function computeRatingDistribution(ratings: Array<{ puntaje: number }>) {
  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const rating of ratings) {
    const score = Math.round(rating.puntaje);
    if (score >= 1 && score <= 5) {
      counts[score] += 1;
    }
  }
  const total = ratings.length;
  return [5, 4, 3, 2, 1].map((score) => ({
    score,
    count: counts[score],
    pct: total > 0 ? Math.round((counts[score] / total) * 100) : 0,
  }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = await getOperationalProjectDetailForRender(id);
  if (!project) return { title: "Proyecto no encontrado - Arma tu pogo" };
  return {
    title: `${project.nombre} (${project.genero}) - Arma tu pogo`,
    description: project.descripcion || `Perfil de ${project.nombre} en Arma tu pogo`,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const [rawProject, user] = await Promise.all([
    getOperationalProjectDetailForRender(id),
    getCurrentUser(),
  ]);

  if (!rawProject) notFound();

  const { project, isOwner, operational } = buildProjectDetailForViewer(
    rawProject,
    user ? { id: user.id, rol: user.rol } : null
  );

  const reputation = getProjectReputationPresentation(project.valoraciones);
  const distribution =
    reputation.total > 0 ? computeRatingDistribution(reputation.ratings) : [];
  const organizerEvents = user?.rol === "ORGANIZADOR" ? await getMyEvents() : [];

  const operationalCache = formatProjectCacheArs(
    operational?.cacheAproximado as DecimalLike | null | undefined
  );

  const displayedLocation = project.ciudad?.trim() || project.ubicacion?.trim() || "";
  const description = project.descripcion?.trim() || "";
  const headlineParts = splitEditorialName(project.nombre);
  const kickerText = displayedLocation
    ? `${displayedLocation} · Proyecto musical`
    : "La escena independiente · Proyecto musical";

  const projectLinks = [
    externalLink("Spotify", project.spotifyUrl, "spotify"),
    externalLink("YouTube", project.youtubeUrl, "youtube"),
    externalLink("Instagram", project.instagramUrl, "instagram"),
    externalLink("Sitio web", project.sitioWebUrl, "web"),
    ...getCustomLinks(project.enlacesPersonalizados),
  ].filter((link): link is ProjectLink => link !== null);

  const showHiringSidebar = Boolean(
    user?.rol === "ORGANIZADOR" || isOwner || !user
  );
  const isOwnerMusician = Boolean(isOwner && user?.rol === "MUSICO");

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
            isOwnerMusician ? "atp-workspace-container" : "atp-editorial-container"
          } relative z-10 py-6 sm:py-8 md:py-10`}
        >
          {/* 1. Navegación discreta de retorno */}
          <nav
            aria-label={
              isOwnerMusician ? "Volver a mis proyectos" : "Volver a bandas y proyectos"
            }
            className="mb-5 sm:mb-6"
          >
            <Link
              href={isOwnerMusician ? "/dashboard/musician/projects" : "/projects"}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <AppIcon icon={ArrowLeft} size="sm" />
              <span>
                {isOwnerMusician ? "Volver a mis proyectos" : "Volver a bandas y proyectos"}
              </span>
            </Link>
          </nav>

          {/*
            Presentación editorial principal:
            - Mobile (<768px): Nombre/Género/Ciudad/Reputación -> Imagen cuadrada -> Biografía y enlaces
            - Desktop (md+): 2 columnas -> Imagen 1:1 protagonista (34%) a la izquierda, Dossier a la derecha
          */}
          <header className="grid grid-cols-1 gap-6 border-b border-border-subtle/80 pb-8 md:grid-cols-[minmax(16.5rem,34%)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:items-start md:gap-x-8 md:gap-y-6 lg:gap-x-10 xl:gap-x-12 md:pb-10">
            {/* Bloque 1: Kicker + Compartir + Nombre + Género/Ciudad + Reputación */}
            <div className="min-w-0 md:col-start-2 md:row-start-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="atp-kicker">{kickerText}</p>
                <ShareButton
                  path={`/projects/${project.id}`}
                  title={`${project.nombre} — Arma tu pogo`}
                  label="Compartir perfil"
                  sharedLabel="Perfil compartido"
                  srCopiedMessage="Enlace del perfil copiado al portapapeles."
                  srSharedMessage="Perfil compartido."
                  srErrorMessage="No se pudo copiar el enlace del perfil."
                />
              </div>

              <h1 className="font-editorial-display mt-3 overflow-visible break-words text-[2.85rem] font-extrabold leading-[0.92] tracking-[-0.015em] text-foreground uppercase italic sm:text-[3.85rem] lg:text-[4.65rem]">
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
                  project.nombre
                )}
              </h1>

              {/* Género, ciudad y reputación integrados en el encabezado */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-l-2 border-brand-red pl-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-signal-red uppercase sm:text-sm">
                  <AppIcon icon={Music} size="sm" />
                  <span className="atp-mono">{project.genero}</span>
                </span>

                {displayedLocation && (
                  <>
                    <span aria-hidden="true" className="text-border-control">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                      <AppIcon icon={MapPin} size="sm" className="text-subtle-foreground" />
                      <span>{displayedLocation}</span>
                    </span>
                  </>
                )}

                <span aria-hidden="true" className="text-border-control">
                  ·
                </span>

                {reputation.total > 0 && reputation.averageScore !== null ? (
                  <a
                    href="#project-ratings-section"
                    className="inline-flex min-h-10 items-center gap-2 rounded-xs bg-surface/80 px-2.5 py-1 text-sm font-semibold text-foreground transition-colors hover:bg-surface-hover hover:text-signal-red"
                  >
                    <RockStarRating
                      score={reputation.averageScore}
                      total={reputation.total}
                      variant="compact"
                      size={22}
                      showValue
                      showOutOfFive
                      showTotal
                    />
                  </a>
                ) : (
                  <a
                    href="#project-ratings-section"
                    className="inline-flex min-h-9 items-center gap-1.5 text-xs text-subtle-foreground transition-colors hover:text-muted-foreground"
                  >
                    <RockStarIcon size={20} fillRatio={0} />
                    <span>Sin valoraciones aún</span>
                  </a>
                )}
              </div>
            </div>

            {/* Bloque 2: Imagen cuadrada 1:1 protagonista (centrada en mobile) */}
            <div className="mx-auto w-full max-w-[20rem] md:col-start-1 md:row-start-1 md:row-span-2 md:mx-0 md:max-w-none">
              <div className="relative aspect-square w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0E0E0D]">
                <EditorialProjectVisual
                  imagenUrl={project.imagenUrl}
                  nombre={project.nombre}
                  prioritizeImage
                />
              </div>
            </div>

            {/* Bloque 3: Biografía + Música y redes integradas */}
            {(description || projectLinks.length > 0) && (
              <div className="min-w-0 space-y-6 md:col-start-2 md:row-start-2">
                {description && (
                  <section aria-labelledby="project-biography-title">
                    <p className="atp-kicker">Propuesta artística</p>
                    <h2
                      id="project-biography-title"
                      className="atp-heading mt-1 text-[1.55rem] sm:text-[1.8rem]"
                    >
                      Biografía y propuesta
                    </h2>
                    <p className="mt-2.5 max-w-[65ch] whitespace-pre-line text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
                      {description}
                    </p>
                  </section>
                )}

                {projectLinks.length > 0 && (
                  <section
                    aria-labelledby="project-links-title"
                    className={description ? "border-t border-border-subtle/70 pt-5" : ""}
                  >
                    <h2 id="project-links-title" className="atp-label">
                      Música y redes
                    </h2>
                    <ul className="mt-3 flex flex-wrap gap-2.5">
                      {projectLinks.map((link, index) => {
                        const PlatformIcon = getPlatformIcon(link.platform);
                        return (
                          <li key={`${link.url}-${index}`}>
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="atp-button atp-button-secondary min-h-10 px-3.5 text-xs font-semibold sm:text-sm"
                            >
                              <AppIcon icon={PlatformIcon} size="sm" className="text-signal-red" />
                              <span>{link.label}</span>
                              <AppIcon
                                icon={ExternalLink}
                                size="sm"
                                className="h-3.5 w-3.5 text-subtle-foreground"
                              />
                              <span className="sr-only"> (abre en una nueva pestaña)</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                )}
              </div>
            )}
          </header>

          {/*
            Cuerpo inferior:
            - Mobile (<1024px): Bloque de contratación primero (order-1), Historial de valoraciones debajo (order-2)
            - Desktop (lg+): Reputación protagonista a la izquierda (order-1), Contratación sticky a la derecha (order-2)
          */}
          <div
            className={
              showHiringSidebar
                ? "mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_24rem] xl:gap-12"
                : "mt-8 lg:mt-10"
            }
          >
            {/* Bloque lateral de contratación / gestión según permisos */}
            {showHiringSidebar && (
              <aside
                aria-labelledby="project-hiring-title"
                className="order-1 rounded-sm border border-border-subtle bg-surface p-5 sm:p-6 lg:sticky lg:top-24 lg:order-2"
              >
                {user?.rol === "ORGANIZADOR" ? (
                  <>
                    <p className="atp-kicker">Contratación directa</p>
                    <h2
                      id="project-hiring-title"
                      className="atp-heading mt-1.5 text-[1.75rem] sm:text-[2rem]"
                    >
                      Contratar proyecto
                    </h2>

                    <div className="mt-4 border-y border-border-subtle/80 py-4">
                      <p className="atp-label">Caché orientativo</p>
                      <p className="atp-mono mt-1.5 text-2xl font-bold tracking-[0.01em] text-foreground">
                        {operationalCache || "A convenir"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-subtle-foreground">
                        Valor de referencia cargado por el proyecto, sujeto a negociación en la
                        contratación.
                      </p>
                    </div>

                    <div className="mt-5">
                      <DeferredInviteModal
                        projectId={project.id}
                        projectName={project.nombre}
                        events={organizerEvents}
                      />
                    </div>
                  </>
                ) : isOwner ? (
                  <>
                    <p className="atp-kicker">Tu proyecto</p>
                    <h2
                      id="project-hiring-title"
                      className="atp-heading mt-1.5 text-[1.75rem] sm:text-[2rem]"
                    >
                      Gestión del perfil
                    </h2>

                    <div className="mt-4 border-y border-border-subtle/80 py-4">
                      <p className="atp-label">Tu caché orientativo</p>
                      <p className="atp-mono mt-1.5 text-2xl font-bold tracking-[0.01em] text-foreground">
                        {operationalCache || "Sin definir"}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-subtle-foreground">
                        Visible únicamente para vos y para organizadores autenticados.
                      </p>
                    </div>

                    <Link
                      href="/dashboard/musician/projects"
                      className="atp-button atp-button-secondary mt-5 w-full text-sm font-semibold"
                    >
                      <span>Administrar en mis proyectos</span>
                      <AppIcon icon={ArrowRight} size="sm" />
                    </Link>
                  </>
                ) : (
                  /* Visitante sin sesión: convocatoria compacta para organizadores SIN caché */
                  <>
                    <p className="atp-kicker">Para organizadores</p>
                    <h2
                      id="project-hiring-title"
                      className="atp-heading mt-1.5 text-[1.6rem] sm:text-[1.85rem]"
                    >
                      ¿Querés sumar este proyecto a tu fecha?
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      Iniciá sesión con tu cuenta de organizador para consultar condiciones de
                      contratación e invitar a este proyecto a tus recitales.
                    </p>
                    <Link
                      href="/auth/login"
                      className="atp-button atp-button-primary mt-5 w-full text-sm font-bold"
                    >
                      <span>Iniciar sesión para contratar</span>
                      <AppIcon icon={ArrowRight} size="sm" />
                    </Link>
                  </>
                )}
              </aside>
            )}

            {/* Sección protagonista: REPUTACIÓN EN LA ESCENA */}
            <section
              id="project-ratings-section"
              aria-labelledby="project-ratings-title"
              className="order-2 min-w-0 lg:order-1"
            >
              <div className="border-b border-border-subtle/80 pb-3.5">
                <p className="atp-kicker">Experiencias en vivo</p>
                <h2
                  id="project-ratings-title"
                  className="atp-heading mt-1.5 text-[1.85rem] sm:text-[2.25rem]"
                >
                  Reputación en la escena
                </h2>
              </div>

              {reputation.total === 0 ? (
                <EmptyState
                  className="mx-0 mt-5 max-w-[36rem] py-8 text-left [&_.mb-3]:justify-start [&_.mt-5]:justify-start [&_p]:mx-0"
                  visual={<RockHandIcon size={56} className="opacity-85" />}
                  title="Todavía no tiene valoraciones"
                  description="Las valoraciones se publican cuando organizadores y bandas completan fechas acordadas en la plataforma."
                />
              ) : (
                <div className="mt-5 space-y-6">
                  {/* Resumen numérico + estrellas Rock Star + distribución 1..5 */}
                  <div className="grid grid-cols-1 gap-6 rounded-sm border border-border-subtle/80 bg-surface/85 p-5 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center sm:gap-8">
                    <div className="space-y-2.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="atp-mono text-4xl font-bold leading-none text-foreground sm:text-5xl">
                          {reputation.averageScore !== null
                            ? formatRatingScoreEsAr(reputation.averageScore)
                            : "—"}
                        </span>
                        <span className="atp-mono text-base font-medium text-muted-foreground">
                          / 5
                        </span>
                      </div>
                      <RockStarRating
                        score={reputation.averageScore}
                        total={reputation.total}
                        variant="scale"
                        size={30}
                      />
                      <p className="text-xs font-medium text-muted-foreground">
                        Basado en {reputation.total}{" "}
                        {reputation.total === 1 ? "valoración real" : "valoraciones reales"}
                      </p>
                    </div>

                    <ul
                      aria-label="Distribución de puntuaciones"
                      className="space-y-2 border-t border-border-subtle/70 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8"
                    >
                      {distribution.map((row) => (
                        <li key={row.score} className="flex items-center gap-2.5 text-xs">
                          <span className="inline-flex w-10 shrink-0 items-center gap-1">
                            <span className="atp-mono font-semibold text-foreground">
                              {row.score}
                            </span>
                            <RockStarIcon size={16} fillRatio={row.count > 0 ? 1 : 0} />
                          </span>
                          <div
                            aria-hidden="true"
                            className="h-2 flex-1 overflow-hidden rounded-xs bg-surface-elevated"
                          >
                            <div
                              className="h-full bg-signal-red"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                          <span className="atp-mono w-7 shrink-0 text-right font-medium text-subtle-foreground">
                            {row.count}
                          </span>
                          <span className="sr-only">
                            {row.count} {row.count === 1 ? "valoración" : "valoraciones"} con{" "}
                            {row.score} de 5
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Historial de reseñas */}
                  <ul className="divide-y divide-border-subtle/80 border-t border-border-subtle/80">
                    {reputation.ratings.map((rating) => (
                      <li key={rating.id} className="py-5">
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                          <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                            <p className="min-w-0 break-words text-sm font-semibold text-foreground sm:text-[0.9375rem]">
                              {rating.autor.nombre} {rating.autor.apellido}
                            </p>
                            <span aria-hidden="true" className="text-border-control">
                              ·
                            </span>
                            <RockStarRating
                              score={rating.puntaje}
                              variant="scale"
                              size={20}
                              showValue
                              showOutOfFive
                              className="shrink-0 text-xs"
                            />
                          </div>
                          <time
                            dateTime={new Date(rating.creadoEn).toISOString()}
                            className="atp-mono shrink-0 text-xs text-subtle-foreground"
                          >
                            {new Date(rating.creadoEn).toLocaleDateString("es-AR")}
                          </time>
                        </div>

                        {rating.comentario && (
                          <p className="mt-3 max-w-[65ch] whitespace-pre-line text-[0.9375rem] leading-relaxed text-muted-foreground">
                            &ldquo;{rating.comentario}&rdquo;
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
  );

  if (isOwnerMusician && user) {
    return (
      <AuthenticatedShell
        role={user.rol}
        user={{ name: `${user.nombre} ${user.apellido}`, email: user.email }}
        sectionTitle="Perfil público"
        activeItemOverride="projects"
      >
        {mainContent}
      </AuthenticatedShell>
    );
  }

  return (
    <div className="atp-page flex min-h-screen flex-col bg-canvas">
      <Navbar variant={user ? "dashboard" : "public"} />
      {mainContent}
      <Footer variant="compact" container="editorial" />
    </div>
  );
}
