import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { EventLineupModal, type LineupProject } from "@/components/events/EventLineupModal";
import { AppIcon } from "@/components/shared/Icon";
import {
  formatDayMonthBadge,
  formatEditorialDateShortEsAr,
  formatLongDateEsAr,
  formatTime24h,
} from "@/lib/formatters";
import {
  formatArs,
  formatTicketCta,
  formatTicketPrice,
  getTicketPriceInfo,
  type TicketPriceSource,
} from "@/lib/ticket-price";

export type EventCardVariant =
  | "vertical"
  | "horizontal"
  | "editorial-featured"
  | "editorial-poster";

interface EventCardProps {
  event: {
    id: string;
    titulo: string;
    startsAt: Date | string;
    ubicacion: string;
    nombreLugar?: string | null;
    ciudad?: string | null;
    bannerUrl?: string | null;
    entradas?: TicketPriceSource[];
    contrataciones?: Array<{
      proyectoMusical: {
        id: string;
        nombre: string;
        genero: string;
        imagenUrl?: string | null;
        spotifyUrl?: string | null;
        youtubeUrl?: string | null;
        instagramUrl?: string | null;
        sitioWebUrl?: string | null;
        enlacesPersonalizados?: unknown;
      };
    }>;
  };
  prioritizeImage?: boolean;
  variant?: EventCardVariant;
  featured?: boolean;
}

function getCustomLinks(value: unknown): Array<{ label: string; url: string }> {
  if (!Array.isArray(value)) return [];

  return value.flatMap((item: unknown) => {
    if (!item || typeof item !== "object") return [];
    const candidate = item as { title?: unknown; label?: unknown; url?: unknown };
    if (typeof candidate.url !== "string" || !isSafeExternalUrl(candidate.url)) return [];

    const label =
      typeof candidate.title === "string"
        ? candidate.title
        : typeof candidate.label === "string"
          ? candidate.label
          : "Otro link";
    return [{ label, url: candidate.url }];
  });
}

function isSafeExternalUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function externalLink(label: string, value?: string | null) {
  return value && isSafeExternalUrl(value) ? { label, url: value } : null;
}

function getLineup(event: EventCardProps["event"]): LineupProject[] {
  return (event.contrataciones ?? []).map(({ proyectoMusical }) => ({
    id: proyectoMusical.id,
    nombre: proyectoMusical.nombre,
    genero: proyectoMusical.genero,
    imagenUrl: proyectoMusical.imagenUrl ?? null,
    links: [
      externalLink("Instagram", proyectoMusical.instagramUrl),
      externalLink("Spotify", proyectoMusical.spotifyUrl),
      externalLink("YouTube", proyectoMusical.youtubeUrl),
      externalLink("Sitio web", proyectoMusical.sitioWebUrl),
      ...getCustomLinks(proyectoMusical.enlacesPersonalizados),
    ].filter((link): link is { label: string; url: string } => link !== null),
  }));
}

function getEditorialPriceChip(entradas?: TicketPriceSource[]) {
  const info = getTicketPriceInfo(entradas);
  if (info.status === "FREE") {
    return { text: "GRATIS", ariaLabel: "Entrada gratuita" };
  }
  if (info.status === "PAID") {
    const formatted = `${info.isFrom ? "Desde " : ""}${formatArs(info.amount)}`;
    return {
      text: formatted,
      ariaLabel: `Precio informativo de entrada: ${formatted}`,
    };
  }
  return {
    text: "CONSULTAR",
    ariaLabel: "Precio de entrada a consultar",
  };
}

export function EditorialFlyerVisual({
  bannerUrl,
  titulo,
  editorialDate,
  prioritizeImage,
}: {
  bannerUrl?: string | null;
  titulo: string;
  editorialDate: string;
  prioritizeImage: boolean;
}) {
  if (bannerUrl) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0F0F0E]">
        {/* Las URLs de flyers son externas y no tienen un host único configurable. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bannerUrl}
          alt={`Flyer de ${titulo}`}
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
      className="home-editorial-surface relative flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center"
    >
      <Image
        src="/branding/calendario-256.webp"
        alt=""
        width={72}
        height={72}
        className="h-16 w-16 object-contain opacity-85"
      />
      <div className="space-y-1">
        <p className="atp-mono text-[0.7rem] font-semibold tracking-[0.14em] text-signal-red uppercase">
          {editorialDate}
        </p>
        <p className="atp-mono text-[0.6875rem] font-medium tracking-[0.12em] text-subtle-foreground uppercase">
          Flyer próximamente
        </p>
      </div>
    </div>
  );
}

export function EventCard({
  event,
  prioritizeImage = false,
  variant = "vertical",
}: EventCardProps) {
  const time = formatTime24h(event.startsAt);
  const lineup = getLineup(event);

  if (variant === "editorial-featured" || variant === "horizontal") {
    const editorialDate = formatEditorialDateShortEsAr(event.startsAt);
    const priceChip = getEditorialPriceChip(event.entradas);

    return (
      <article className="group grid grid-cols-1 overflow-hidden rounded-sm border border-border-subtle/80 bg-[#141413] transition-colors hover:border-border-control sm:grid-cols-[13rem_minmax(0,1fr)]">
        <Link
          href={`/events/${event.id}`}
          aria-label={`Ver detalles de ${event.titulo}`}
          className="relative block aspect-[4/5] w-full overflow-hidden border-b border-border-subtle/70 bg-[#0F0F0E] sm:border-b-0 sm:border-r"
        >
          <EditorialFlyerVisual
            bannerUrl={event.bannerUrl}
            titulo={event.titulo}
            editorialDate={editorialDate}
            prioritizeImage={prioritizeImage}
          />
        </Link>

        <div className="flex min-w-0 flex-col justify-center gap-3.5 p-4 sm:p-5">
          <div>
            <p className="atp-mono text-xs font-semibold tracking-[0.04em] text-signal-red uppercase">
              {editorialDate} · {time} HS
            </p>

            <h3 className="mt-1 font-display text-[1.9rem] leading-[0.96] tracking-[0.02em] text-foreground uppercase sm:text-[2.2rem]">
              <Link
                href={`/events/${event.id}`}
                className="transition-colors hover:text-signal-red"
              >
                {event.titulo}
              </Link>
            </h3>
          </div>

          <div className="flex items-start gap-2">
            <AppIcon
              icon={MapPin}
              size="sm"
              className="mt-0.5 text-muted-foreground"
            />
            <div className="min-w-0">
              <p className="text-[0.9375rem] font-semibold text-foreground">
                {event.nombreLugar || "Lugar a confirmar"}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                {event.ubicacion}
                {event.ciudad ? ` · ${event.ciudad}` : ""}
              </p>
            </div>
          </div>

          <div>
            <EventLineupModal
              eventId={event.id}
              eventTitle={event.titulo}
              eventDateLabel={`${editorialDate} · ${time} HS`}
              eventVenueLabel={
                event.nombreLugar
                  ? `${event.nombreLugar}${event.ciudad ? ` · ${event.ciudad}` : ""}`
                  : event.ciudad || event.ubicacion
              }
              projects={lineup}
              variant="editorial"
            />
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle/70 pt-3.5">
            <span
              aria-label={priceChip.ariaLabel}
              className="atp-mono inline-flex min-h-10 items-center rounded-xs bg-paper-light px-3.5 py-2 text-sm font-bold leading-none tracking-[0.02em] text-ink-dark sm:text-base"
            >
              {priceChip.text}
            </span>

            <Link
              href={`/events/${event.id}`}
              className="atp-button atp-button-primary min-h-10 px-5 text-sm font-bold"
            >
              <span>Ver recital</span>
              <AppIcon icon={ArrowRight} size="sm" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "editorial-poster") {
    const editorialDate = formatEditorialDateShortEsAr(event.startsAt);
    const priceChip = getEditorialPriceChip(event.entradas);

    return (
      <article className="group flex h-full flex-col border-b border-border-subtle/70 pb-4">
        <Link
          href={`/events/${event.id}`}
          aria-label={`Ver detalles de ${event.titulo}`}
          className="relative block aspect-[4/5] w-full overflow-hidden rounded-xs border border-border-subtle/80 bg-[#0F0F0E] transition-colors group-hover:border-border-control"
        >
          <EditorialFlyerVisual
            bannerUrl={event.bannerUrl}
            titulo={event.titulo}
            editorialDate={editorialDate}
            prioritizeImage={prioritizeImage}
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col pt-3.5">
          <p className="atp-mono text-xs font-semibold tracking-[0.03em] text-signal-red uppercase">
            {editorialDate} · {time} HS
          </p>

          <h3 className="mt-1 font-display text-[1.65rem] leading-[0.98] tracking-[0.02em] text-foreground uppercase sm:text-[1.85rem]">
            <Link
              href={`/events/${event.id}`}
              className="transition-colors hover:text-signal-red"
            >
              {event.titulo}
            </Link>
          </h3>

          <div className="mt-2 flex items-start gap-1.5">
            <AppIcon
              icon={MapPin}
              size="sm"
              className="mt-0.5 text-muted-foreground"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {event.nombreLugar || "Lugar a confirmar"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {event.ubicacion}
                {event.ciudad ? ` · ${event.ciudad}` : ""}
              </p>
            </div>
          </div>

          <div className="mt-2">
            <EventLineupModal
              eventId={event.id}
              eventTitle={event.titulo}
              eventDateLabel={`${editorialDate} · ${time} HS`}
              eventVenueLabel={
                event.nombreLugar
                  ? `${event.nombreLugar}${event.ciudad ? ` · ${event.ciudad}` : ""}`
                  : event.ciudad || event.ubicacion
              }
              projects={lineup}
              variant="editorial"
            />
          </div>

          <div className="mt-auto flex items-center justify-between gap-2.5 pt-3.5">
            <span
              aria-label={priceChip.ariaLabel}
              className="atp-mono inline-flex min-h-9 items-center rounded-xs bg-paper-light px-3 py-1.5 text-sm font-bold leading-none tracking-[0.02em] text-ink-dark"
            >
              {priceChip.text}
            </span>

            <Link
              href={`/events/${event.id}`}
              className="atp-button atp-button-primary min-h-10 px-3.5 text-xs font-bold sm:text-sm"
            >
              <span>Ver recital</span>
              <AppIcon icon={ArrowRight} size="sm" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  const { day, month } = formatDayMonthBadge(event.startsAt);
  const fullDate = formatLongDateEsAr(event.startsAt);
  const priceInfo = getTicketPriceInfo(event.entradas);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-neutral-800 bg-neutral-950 transition-colors hover:border-neutral-600">
      <Link
        href={`/events/${event.id}`}
        aria-label={`Ver detalles de ${event.titulo}`}
        className="relative block aspect-[4/5] overflow-hidden bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-500"
      >
        {event.bannerUrl ? (
          // Las URLs de flyers son externas y no tienen un host único configurable.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.bannerUrl}
            alt={`Flyer de ${event.titulo}`}
            loading={prioritizeImage ? "eager" : "lazy"}
            fetchPriority={prioritizeImage ? "high" : "auto"}
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
          />
        ) : (
          <div className="event-flyer-placeholder h-full w-full" aria-hidden="true">
            <span>FLYER NO DISPONIBLE</span>
          </div>
        )}
        <div className="absolute left-0 top-0 min-w-14 bg-red-600 px-2.5 py-2 text-center text-white shadow-lg">
          <span className="block text-xl font-black leading-none">{day}</span>
          <span className="block text-[0.7rem] font-black uppercase tracking-[0.18em]">{month}</span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">
          {fullDate} · {time} hs
        </p>
        <h3 className="event-card-title mt-1 text-xl font-black leading-tight text-white">
          <Link href={`/events/${event.id}`} className="hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500">
            {event.titulo}
          </Link>
        </h3>

        <dl className="mt-3 space-y-2 border-t border-neutral-800 pt-2.5 text-sm">
          {/* Con precio o gratuita, el valor ya se comunica en el botón; sólo se conserva el fallback. */}
          {priceInfo.status === "UNKNOWN" && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-neutral-500">Entrada</dt>
              <dd className="mt-0.5 font-black text-white">{formatTicketPrice(event.entradas)}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-neutral-500">Lugar</dt>
            <dd className="mt-0.5 font-bold text-neutral-200">{event.nombreLugar || "Lugar a confirmar"}</dd>
            <dd className="text-neutral-400">{event.ubicacion}{event.ciudad ? ` · ${event.ciudad}` : ""}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-2 pt-3 sm:flex-row">
          <EventLineupModal
            eventId={event.id}
            eventTitle={event.titulo}
            eventDateLabel={`${fullDate} · ${time} hs`}
            eventVenueLabel={
              event.nombreLugar
                ? `${event.nombreLugar}${event.ciudad ? ` · ${event.ciudad}` : ""}`
                : event.ciudad || event.ubicacion
            }
            projects={lineup}
          />
          <button
            type="button"
            disabled
            aria-describedby={`ticket-note-${event.id}`}
            className="min-h-11 flex-1 cursor-not-allowed bg-red-600 px-2 py-2 text-xs font-black text-white opacity-65 sm:min-h-10"
          >
            {formatTicketCta(event.entradas)}
          </button>
        </div>
        <p id={`ticket-note-${event.id}`} className="sr-only">
          {priceInfo.status === "FREE"
            ? "Entrada gratuita. No requiere compra."
            : "La compra de entradas todavía no está disponible en la plataforma."}
        </p>
      </div>
    </article>
  );
}
