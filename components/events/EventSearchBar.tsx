import Link from "next/link";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

interface EventSearchBarProps {
  search?: string;
  city?: string;
  action?: string;
  clearHref?: string;
  idPrefix?: string;
  className?: string;
}

export function EventSearchBar({
  search,
  city,
  action,
  clearHref = "/events",
  idPrefix = "events",
  className = "",
}: EventSearchBarProps) {
  const hasFilters = Boolean(search || city);

  return (
    <div className={className}>
      <form
        method="GET"
        action={action}
        aria-label="Buscar recitales"
        className="flex flex-col gap-2.5 md:flex-row md:items-stretch"
      >
        <div className="flex flex-1 flex-col overflow-hidden rounded-sm border border-border-control/90 bg-canvas/90 transition-colors focus-within:border-signal-red sm:flex-row sm:items-stretch">
          <div className="relative flex flex-1 items-center">
            <label className="sr-only" htmlFor={`${idPrefix}-search`}>
              Banda, evento o lugar
            </label>
            <Search
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
            />
            <input
              id={`${idPrefix}-search`}
              type="search"
              name="search"
              defaultValue={search || ""}
              placeholder="Banda, evento o lugar"
              className="min-h-[3.125rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.5rem] md:text-base"
            />
          </div>

          <div
            aria-hidden="true"
            className="h-px bg-border-subtle sm:my-3 sm:h-auto sm:w-px"
          />

          <div className="relative flex items-center sm:w-56 md:w-64 lg:w-72">
            <label className="sr-only" htmlFor={`${idPrefix}-city`}>
              Ciudad
            </label>
            <MapPin
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 shrink-0 text-muted-foreground"
            />
            <input
              id={`${idPrefix}-city`}
              type="search"
              name="city"
              defaultValue={city || ""}
              placeholder="Ciudad"
              className="min-h-[3.125rem] w-full bg-transparent py-2.5 pl-12 pr-4 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground focus:outline-none md:min-h-[3.5rem] md:text-base"
            />
          </div>
        </div>

        <button
          type="submit"
          className="atp-button atp-button-primary min-h-[3.125rem] whitespace-nowrap px-7 text-[0.9375rem] font-bold md:min-h-[3.5rem] md:px-8 md:text-base"
        >
          <span>Buscar fechas</span>
          <AppIcon icon={ArrowRight} size="md" />
        </button>
      </form>

      {hasFilters && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span>
            Filtros activos:
            {search ? (
              <strong className="ml-1.5 font-semibold text-foreground">
                &ldquo;{search}&rdquo;
              </strong>
            ) : null}
            {search && city ? " · " : null}
            {city ? (
              <strong className="ml-1 font-semibold text-foreground">{city}</strong>
            ) : null}
          </span>

          <Link
            href={clearHref}
            className="inline-flex min-h-9 items-center gap-1 font-semibold text-signal-red transition-colors hover:text-signal-red-hover hover:underline"
          >
            <AppIcon icon={X} size="sm" />
            <span>Limpiar filtros</span>
          </Link>
        </div>
      )}
    </div>
  );
}
