import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DeferredEditProjectModal } from "@/components/projects/DeferredEditProjectModal";
import { AppIcon } from "@/components/shared/Icon";
import { formatCurrencyArs } from "@/lib/formatters";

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

type ProjectCardProps =
  | {
      project: ProjectCardProject;
      variant?: "public" | "editorial";
      prioritizeImage?: boolean;
      showCache?: boolean;
    }
  | {
      project: ProjectCardProject & { estaActivo: boolean };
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
  if (imagenUrl) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0E0E0D] p-2">
        {/* Las imágenes de proyectos pueden provenir de hosts externos no configurables. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagenUrl}
          alt={`Imagen de ${nombre}`}
          loading={prioritizeImage ? "eager" : "lazy"}
          fetchPriority={prioritizeImage ? "high" : "auto"}
          decoding={prioritizeImage ? "sync" : "async"}
          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[#0E0E0D]"
    >
      <Image
        src="/branding/editorial/project-placeholder.webp"
        alt=""
        fill
        sizes="(max-width: 639px) 32vw, (max-width: 1023px) 50vw, 25vw"
        className="object-cover transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/55 to-transparent px-2 pt-7 pb-2 sm:pt-10 sm:pb-2.5">
        <span className="atp-mono text-[0.6rem] font-medium tracking-[0.12em] text-foreground/80 uppercase sm:text-[0.6875rem]">
          Sin imagen
        </span>
      </div>
    </div>
  );
}

export function ProjectCard(props: ProjectCardProps) {
  if (props.variant === "dashboard") {
    const { project } = props;
    const cacheAmount = project.cacheAproximado == null
      ? null
      : Number(project.cacheAproximado.toString());
    const hasCache = cacheAmount !== null && Number.isFinite(cacheAmount) && cacheAmount > 0;

    return (
      <article className="atp-card group grid w-full max-w-[27.5rem] min-w-0 grid-cols-[6.5rem_minmax(0,1fr)] place-self-start overflow-hidden sm:grid-cols-[8.5rem_minmax(0,1fr)] lg:grid-cols-[10.5rem_minmax(0,1fr)]">
        <div className="aspect-square w-full self-start border-r border-neutral-800 bg-neutral-950">
          {project.imagenUrl ? (
            // Las imágenes de proyectos pueden provenir de hosts externos no configurables.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.imagenUrl}
              alt={`Imagen de ${project.nombre}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-neutral-900 px-2 text-center">
              <span className="text-[0.6rem] font-semibold uppercase leading-tight tracking-[0.1em] text-neutral-600 sm:text-xs sm:tracking-[0.14em]">
                Sin imagen del proyecto
              </span>
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col p-3">
          <h3 className="atp-heading truncate text-[1.35rem] sm:text-[1.5rem]" title={project.nombre}>
            {project.nombre}
          </h3>

          <p className="mt-1 line-clamp-1 text-sm leading-snug text-neutral-400">
            {project.descripcion || project.genero}
          </p>

          <dl className="mt-2 space-y-1 border-t border-neutral-800 pt-2 text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-neutral-500">Estado</dt>
              <dd className={project.estaActivo ? "shrink-0 font-semibold text-emerald-400" : "shrink-0 font-semibold text-neutral-500"}>
                {project.estaActivo ? "● Activo" : "○ Inactivo"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-neutral-500">Caché orientativo</dt>
              <dd className="shrink-0 font-semibold text-neutral-200">
                {hasCache
                  ? `$${cacheAmount.toLocaleString("es-AR")}`
                  : "Sin definir"}
              </dd>
            </div>
          </dl>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-neutral-800 pt-2 [&_.atp-button]:min-h-9 [&_.atp-button]:px-3 [&_.atp-button]:text-xs">
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex min-h-9 items-center text-xs font-bold text-red-400 underline-offset-4 hover:text-red-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:text-sm"
            >
              Ver perfil público →
            </Link>
            <DeferredEditProjectModal
              project={{
                id: project.id,
                nombre: project.nombre,
                genero: project.genero,
                descripcion: project.descripcion ?? "",
                cacheAproximado: project.cacheAproximado ? Number(project.cacheAproximado.toString()) : null,
                ciudad: project.ciudad ?? "",
                imagenUrl: project.imagenUrl ?? "",
                spotifyUrl: project.spotifyUrl ?? "",
                youtubeUrl: project.youtubeUrl ?? "",
                instagramUrl: project.instagramUrl ?? "",
                sitioWebUrl: project.sitioWebUrl ?? "",
                enlacesPersonalizados: Array.isArray(project.enlacesPersonalizados)
                  ? project.enlacesPersonalizados.filter(
                      (link): link is { title: string; url: string } =>
                        Boolean(link) && typeof link === "object" && "title" in link && "url" in link &&
                        typeof link.title === "string" && typeof link.url === "string"
                    )
                  : [],
              }}
            />
          </div>
        </div>
      </article>
    );
  }

  const { project, prioritizeImage = false, showCache = false } = props;
  const genre = project.genero.trim();
  const city = project.ciudad?.trim() || "";
  const description = project.descripcion?.trim() || "";
  const formattedCache = showCache ? formatCurrencyArs(project.cacheAproximado) : null;
  const cacheNumeric =
    showCache && project.cacheAproximado != null
      ? Number(project.cacheAproximado.toString())
      : null;
  const hasCache = Boolean(formattedCache && cacheNumeric !== null && cacheNumeric > 0);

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
