import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { DeferredEditProjectModal } from "@/components/projects/DeferredEditProjectModal";
import { ProjectImage } from "@/components/projects/ProjectImage";
import { AppIcon } from "@/components/shared/Icon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatProjectCacheArs, serializeDecimalToNumber } from "@/lib/decimal";

interface ProjectCardProject {
  id: string;
  nombre: string;
  genero: string;
  descripcion?: string | null;
  cacheAproximado?: number | string | { toString(): string } | null;
  ubicacion?: string | null;
  ciudad?: string | null;
  imagenUrl?: string | null;
  spotifyUrl?: string | null;
  youtubeUrl?: string | null;
  instagramUrl?: string | null;
  sitioWebUrl?: string | null;
  enlacesPersonalizados?: unknown;
  usuario?: {
    nombre: string;
    apellido: string;
  } | null;
}

export type DashboardProjectCardProject = ProjectCardProject & { estaActivo: boolean };

type ProjectCardProps =
  | {
      project: ProjectCardProject;
      variant?: "public" | "editorial";
      prioritizeImage?: boolean;
      showCache?: boolean;
    }
  | {
      project: DashboardProjectCardProject;
      variant: "dashboard";
    };

export function EditorialProjectVisual({
  imagenUrl,
  nombre,
  prioritizeImage = false,
}: {
  imagenUrl?: string | null;
  nombre: string;
  prioritizeImage?: boolean;
}) {
  return (
    <ProjectImage
      src={imagenUrl}
      alt={`Imagen de ${nombre}`}
      fit="contain"
      prioritize={prioritizeImage}
      showEmptyLabel
      className="transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      placeholderClassName="transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  );
}

export function ProjectCard(props: ProjectCardProps) {
  if (props.variant === "dashboard") {
    const { project } = props;
    const cacheAmount = serializeDecimalToNumber(project.cacheAproximado);
    const formattedCache = formatProjectCacheArs(cacheAmount);

    const editableProject = {
      id: project.id,
      nombre: project.nombre,
      genero: project.genero,
      descripcion: project.descripcion ?? "",
      cacheAproximado: cacheAmount,
      ciudad: project.ciudad ?? "",
      imagenUrl: project.imagenUrl ?? "",
      spotifyUrl: project.spotifyUrl ?? "",
      youtubeUrl: project.youtubeUrl ?? "",
      instagramUrl: project.instagramUrl ?? "",
      sitioWebUrl: project.sitioWebUrl ?? "",
      enlacesPersonalizados: Array.isArray(project.enlacesPersonalizados)
        ? project.enlacesPersonalizados.filter(
            (link): link is { title: string; url: string } =>
              Boolean(link) &&
              typeof link === "object" &&
              "title" in link &&
              "url" in link &&
              typeof link.title === "string" &&
              typeof link.url === "string"
          )
        : [],
    };

    return (
      <article className="group flex h-full min-w-0 flex-col rounded-md border border-border-subtle/90 bg-surface p-3.5 transition-colors hover:border-border-control">
        <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-3.5">
          <div className="relative aspect-square h-[5.25rem] w-[5.25rem] shrink-0 overflow-hidden rounded-sm border border-border-subtle/80 bg-[#0E0E0D] min-[390px]:h-[5.75rem] min-[390px]:w-[5.75rem] sm:h-[6.75rem] sm:w-[6.75rem]">
            <EditorialProjectVisual
              imagenUrl={project.imagenUrl}
              nombre={project.nombre}
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col self-stretch">
            <div className="flex flex-col items-start gap-1.5 min-[380px]:flex-row min-[380px]:items-start min-[380px]:justify-between min-[380px]:gap-2">
              <div className="min-w-0 flex-1">
                <h2
                  className="font-display line-clamp-2 text-[1.45rem] leading-[0.96] tracking-[0.02em] text-foreground uppercase sm:text-[1.65rem]"
                  title={project.nombre}
                >
                  {project.nombre}
                </h2>
                <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
                  {project.genero}
                </p>
              </div>
              <StatusBadge
                status={project.estaActivo ? "Activo" : "Inactivo"}
                className="shrink-0"
              />
            </div>

            <div className="mt-auto pt-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 border-t border-border-subtle/60 pt-2">
                <span className="text-xs text-subtle-foreground">Caché orientativo</span>
                <span
                  className={`atp-mono text-sm font-semibold sm:text-[0.95rem] ${
                    formattedCache ? "text-foreground" : "text-subtle-foreground"
                  }`}
                >
                  {formattedCache ?? "Sin definir"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle/60 pt-2.5 min-[380px]:flex-row min-[380px]:items-center">
          <div className="min-[380px]:flex-1 [&>button.atp-button]:min-h-11 [&>button.atp-button]:w-full [&>button.atp-button]:px-3 [&>button.atp-button]:text-xs sm:[&>button.atp-button]:min-h-10 sm:[&>button.atp-button]:text-sm">
            <DeferredEditProjectModal project={editableProject} />
          </div>

          {project.estaActivo ? (
            <Link
              href={`/projects/${project.id}`}
              className="atp-button min-h-11 w-full border border-border-subtle/80 bg-transparent px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-control hover:bg-surface-hover hover:text-foreground min-[380px]:flex-1 sm:min-h-10 sm:text-sm"
            >
              <AppIcon icon={ExternalLink} size="sm" />
              <span>Ver perfil público</span>
            </Link>
          ) : (
            <p className="flex min-h-11 items-center justify-center rounded-sm border border-border-subtle/50 bg-canvas/40 px-3 text-xs text-subtle-foreground min-[380px]:flex-1 sm:min-h-10">
              Perfil público no visible
            </p>
          )}
        </div>
      </article>
    );
  }

  const { project, prioritizeImage = false, showCache = false } = props;
  const genre = project.genero.trim();
  const city = project.ciudad?.trim() || "";
  const description = project.descripcion?.trim() || "";
  const formattedCache = showCache ? formatProjectCacheArs(project.cacheAproximado) : null;
  const hasCache = Boolean(formattedCache);

  return (
    <article className="group grid min-w-0 grid-cols-[32%_minmax(0,1fr)] gap-3.5 border-b border-border-subtle/70 pb-4 sm:flex sm:h-full sm:flex-col sm:gap-0">
      <Link
        href={`/projects/${project.id}`}
        aria-label={`Ver perfil de ${project.nombre}`}
        className="relative block aspect-square w-full self-start overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0E0E0D] transition-colors group-hover:border-border-control"
      >
        <EditorialProjectVisual
          imagenUrl={project.imagenUrl}
          nombre={project.nombre}
          prioritizeImage={prioritizeImage}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col sm:pt-3.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
          {genre && (
            <p className="atp-mono truncate text-[0.7rem] font-semibold tracking-[0.07em] text-signal-red uppercase sm:text-xs">
              {genre}
            </p>
          )}
          {genre && city && (
            <span aria-hidden="true" className="text-border-control">
              ·
            </span>
          )}
          {city && (
            <p className="inline-flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
              <AppIcon icon={MapPin} size="sm" className="h-3.5 w-3.5 text-subtle-foreground" />
              <span className="truncate">{city}</span>
            </p>
          )}
        </div>

        <h2
          className="mt-1 line-clamp-2 font-display text-[1.55rem] leading-[0.95] tracking-[0.02em] text-foreground uppercase sm:mt-1.5 sm:text-[2.1rem]"
          title={project.nombre}
        >
          <Link
            href={`/projects/${project.id}`}
            className="transition-colors hover:text-signal-red"
          >
            {project.nombre}
          </Link>
        </h2>

        {description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-muted-foreground sm:mt-2 sm:text-sm">
            {description}
          </p>
        )}

        <div
          className={`mt-3 flex flex-wrap items-center gap-2 pt-2 sm:mt-auto sm:pt-4 ${
            showCache ? "justify-between" : "justify-start sm:justify-end"
          }`}
        >
          {showCache && (
            <div className="min-w-0">
              {hasCache ? (
                <p className="atp-mono text-xs font-semibold text-foreground sm:text-sm">
                  <span className="font-sans text-[0.6875rem] font-medium tracking-[0.04em] text-subtle-foreground uppercase">
                    Caché ref.{" "}
                  </span>
                  {formattedCache}
                </p>
              ) : (
                <p className="text-xs text-subtle-foreground">Caché a convenir</p>
              )}
            </div>
          )}

          <Link
            href={`/projects/${project.id}`}
            className="atp-button atp-button-secondary min-h-10 px-3 text-xs font-semibold sm:px-3.5 sm:text-sm"
          >
            <span>Ver perfil</span>
            <AppIcon icon={ArrowRight} size="sm" />
          </Link>
        </div>
      </div>
    </article>
  );
}
