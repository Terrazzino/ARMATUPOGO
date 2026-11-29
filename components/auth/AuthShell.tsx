import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

export interface AuthEditorialPanelProps {
  heroImageSrc: string;
  heroImagePosition?: string;
  mobileHeroPosition?: string;
  kicker: string;
  headlineLines: string[];
  accentText: string;
}

interface AuthShellProps {
  title: string;
  /** Enfatiza la última parte del título con paper-red.webp en mobile/tablet (<lg). */
  mobileTitleAccent?: {
    prefix: string;
    accent: string;
  };
  subtitle: string;
  eyebrow: string;
  children: React.ReactNode;
  size?: "default" | "wide";
  variant?: "legacy" | "editorial";
  mobileHeroDensity?: "default" | "compact";
  editorialPanel?: AuthEditorialPanelProps;
  regionalFooter?: string;
  backHref?: string;
  backLabel?: string;
}

/**
 * Puntos de rasgado orgánico (x en 0..400, y en 0..44 desde el borde superior de la banda inferior de 44px).
 * Compartidos entre el clip-path de la fotografía y la fibra crema subyacente para garantizar
 * una única transición continua sobre el fondo texturizado, sin segundas líneas horizontales.
 */
const TORN_EDGE_BAND_PX = 44;

const TORN_EDGE_POINTS: ReadonlyArray<readonly [number, number, number]> = [
  // [x (0..400), yFoto (px desde tope de banda), espesorFibra (px debajo del corte)]
  [0, 14, 3.5],
  [12, 16.5, 4.2],
  [25, 22, 3.0],
  [36, 17, 4.8],
  [49, 11.5, 3.4],
  [61, 15, 2.6],
  [74, 21.5, 4.4],
  [89, 25, 3.8],
  [104, 29.5, 5.0],
  [118, 27, 3.2],
  [131, 32, 4.5],
  [145, 24.5, 3.1],
  [158, 19.5, 4.6],
  [172, 23.5, 2.8],
  [186, 16, 4.2],
  [201, 10.5, 3.6],
  [215, 14.5, 5.1],
  [229, 19, 3.0],
  [244, 26, 4.4],
  [259, 28.5, 3.4],
  [273, 22.5, 4.8],
  [288, 29, 3.3],
  [303, 34.5, 4.6],
  [318, 31.5, 2.9],
  [332, 26, 4.3],
  [346, 18.5, 3.7],
  [360, 21.5, 4.9],
  [374, 15.5, 3.1],
  [387, 17.5, 4.0],
  [400, 13, 3.4],
];

const TORN_HERO_CLIP_PATH = `polygon(0% 0%, 100% 0%, ${[...TORN_EDGE_POINTS]
  .reverse()
  .map(([x, y]) => {
    const xPct = Number(((x / 400) * 100).toFixed(2));
    const offsetFromBottom = Number((TORN_EDGE_BAND_PX - y).toFixed(1));
    return `${xPct}% calc(100% - ${offsetFromBottom}px)`;
  })
  .join(", ")})`;

const TORN_FIBER_OUTER_PATH = [
  `M -4 ${TORN_EDGE_POINTS[0][1] - 6}`,
  ...TORN_EDGE_POINTS.map(([x, y]) => `L ${x} ${Number((y - 5).toFixed(1))}`),
  `L 404 ${TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][1] - 6}`,
  `L 404 ${TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][1] + TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][2]}`,
  ...[...TORN_EDGE_POINTS]
    .reverse()
    .map(([x, y, thick]) => `L ${x} ${Number((y + thick).toFixed(1))}`),
  `L -4 ${TORN_EDGE_POINTS[0][1] + TORN_EDGE_POINTS[0][2]}`,
  "Z",
].join(" ");

const TORN_FIBER_INNER_PATH = [
  `M -4 ${TORN_EDGE_POINTS[0][1] - 4}`,
  ...TORN_EDGE_POINTS.map(([x, y]) => `L ${x} ${Number((y - 3).toFixed(1))}`),
  `L 404 ${TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][1] - 4}`,
  `L 404 ${Number((TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][1] + TORN_EDGE_POINTS[TORN_EDGE_POINTS.length - 1][2] * 0.55).toFixed(1))}`,
  ...[...TORN_EDGE_POINTS]
    .reverse()
    .map(([x, y, thick]) => `L ${x} ${Number((y + thick * 0.55).toFixed(1))}`),
  `L -4 ${Number((TORN_EDGE_POINTS[0][1] + TORN_EDGE_POINTS[0][2] * 0.55).toFixed(1))}`,
  "Z",
].join(" ");

/**
 * Fibra crema orgánica subyacente al corte de la fotografía.
 * No pinta ningún bloque sólido debajo: deja ver directamente la textura editorial del fondo.
 */
function TornPaperFiberEdge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 44"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 block h-11 w-full"
    >
      <defs>
        <filter
          id="atp-torn-paper-fiber"
          x="-4%"
          y="-20%"
          width="108%"
          height="145%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06 0.18"
            numOctaves="3"
            seed="23"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <path
        d={TORN_FIBER_OUTER_PATH}
        fill="#DDD4C5"
        fillOpacity="0.68"
        filter="url(#atp-torn-paper-fiber)"
      />
      <path
        d={TORN_FIBER_INNER_PATH}
        fill="#F4EFE6"
        fillOpacity="0.52"
        filter="url(#atp-torn-paper-fiber)"
      />
    </svg>
  );
}

export function AuthShell({
  title,
  mobileTitleAccent,
  subtitle,
  eyebrow,
  children,
  size = "default",
  variant = "legacy",
  mobileHeroDensity = "default",
  editorialPanel,
  regionalFooter = "Rosario · Escena independiente",
  backHref = "/",
  backLabel = "Volver al inicio",
}: AuthShellProps) {
  if (variant === "editorial" && editorialPanel) {
    const gridColumns =
      size === "wide"
        ? "lg:grid-cols-[50fr_50fr] xl:grid-cols-[52fr_48fr]"
        : "lg:grid-cols-[55fr_45fr]";
    const formColumnWidth = size === "wide" ? "max-w-[34rem]" : "max-w-[25rem]";
    const mobileHeroHeight =
      mobileHeroDensity === "compact"
        ? "h-[clamp(9rem,22dvh,12.5rem)]"
        : "h-[clamp(11.5rem,31dvh,17.25rem)]";
    const headerSpacing = size === "wide" ? "mb-5 sm:mb-6" : "mb-6 sm:mb-7 lg:mb-8";

    return (
      <div className={`min-h-dvh w-full bg-canvas text-foreground lg:grid ${gridColumns}`}>
        {/* Panel editorial fotográfico izquierdo (desktop y laptop) */}
        <aside
          aria-label="Identidad editorial de Arma tu pogo"
          className="relative hidden min-h-dvh flex-col justify-between overflow-hidden bg-canvas lg:flex"
        >
          <Image
            src={editorialPanel.heroImageSrc}
            alt=""
            fill
            priority
            sizes="55vw"
            aria-hidden="true"
            className={`object-cover ${editorialPanel.heroImagePosition ?? "object-[58%_30%]"}`}
          />

          {/* Scrim editorial balanceado: preserva energía y detalles del público, refuerza lectura del claim y funde suavemente hacia el panel derecho */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13,13,12,0.74) 0%, rgba(13,13,12,0.12) 26%, rgba(13,13,12,0.28) 54%, rgba(13,13,12,0.94) 100%), linear-gradient(90deg, rgba(13,13,12,0.44) 0%, rgba(13,13,12,0) 34%, rgba(13,13,12,0) 72%, rgba(13,13,12,0.96) 100%)",
            }}
          />

          {/* Decoración periférica editorial rasgada en el margen izquierdo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 select-none overflow-hidden opacity-85 xl:w-12"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, black 0%, black 52%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, black 0%, black 52%, transparent 100%)",
            }}
          >
            <Image
              src="/branding/editorial/editorial-edge.webp"
              alt=""
              width={253}
              height={1400}
              className="h-full w-full object-cover object-left"
            />
          </div>

          {/* Marca superior izquierda */}
          <div className="relative z-20 px-10 pt-9 xl:px-14 xl:pt-11">
            <Link
              href="/"
              aria-label="Arma tu pogo - Ir al inicio"
              className="inline-flex min-h-11 items-center gap-3.5 text-foreground transition-opacity hover:opacity-90"
            >
              <Image
                src="/branding/arma-tu-pogo-logo.optimized.webp"
                alt=""
                aria-hidden="true"
                width={52}
                height={52}
                priority
                className="h-12 w-12 object-contain"
              />
              <span aria-hidden="true" className="h-7 w-px bg-border-control/70" />
              <span className="font-display text-[1.75rem] leading-none tracking-[0.04em] text-foreground uppercase">
                Arma tu pogo
              </span>
            </Link>
          </div>

          {/* Bloque editorial inferior */}
          <div className="relative z-20 px-10 pb-10 xl:px-14 xl:pb-12">
            <p className="text-xs font-semibold tracking-[0.22em] text-signal-red uppercase drop-shadow-[0_1px_8px_rgba(13,13,12,0.9)]">
              {editorialPanel.kicker}
            </p>
            <div className="font-editorial-display mt-3 overflow-visible text-[clamp(2.75rem,4.25vw,4.15rem)] font-extrabold leading-[0.9] tracking-[-0.015em] text-foreground uppercase italic drop-shadow-[0_2px_14px_rgba(13,13,12,0.85)]">
              {editorialPanel.headlineLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="mt-2.5">
                <span className="relative inline-block px-4 py-1 text-ink-dark drop-shadow-none">
                  <Image
                    src="/branding/editorial/paper-red.webp"
                    alt=""
                    fill
                    sizes="420px"
                    aria-hidden="true"
                    className="pointer-events-none -z-10 select-none object-fill"
                  />
                  <span className="relative z-10 pr-1.5">{editorialPanel.accentText}</span>
                </span>
              </p>
            </div>
          </div>
        </aside>

        {/* Columna principal (en mobile/tablet: hero fotográfico continuo + rasgado + formulario + cierre regional; en desktop: panel derecho limpio) */}
        <main className="home-editorial-surface relative flex min-h-dvh flex-col overflow-x-clip bg-canvas lg:justify-between lg:border-l lg:border-border-subtle/50 lg:px-10 lg:py-8 xl:px-14">
          {/* Hero fotográfico fluido + header superpuesto + transición de papel rasgado (solo mobile/tablet <lg) */}
          <div className={`relative ${mobileHeroHeight} w-full shrink-0 lg:hidden`}>
            {/* Fibra crema orgánica subyacente al corte de la fotografía (sin bloque sólido debajo) */}
            <TornPaperFiberEdge />

            {/* Fotografía recortada con silueta orgánica irregular + scrim superior para el header */}
            <div
              className="absolute inset-0 z-10 overflow-hidden"
              style={{ clipPath: TORN_HERO_CLIP_PATH }}
            >
              <Image
                src={editorialPanel.heroImageSrc}
                alt=""
                fill
                priority
                sizes="100vw"
                aria-hidden="true"
                className={`object-cover ${editorialPanel.mobileHeroPosition ?? "object-[58%_30%]"}`}
              />

              {/* Scrim superior únicamente para garantizar legibilidad del header preservando energía y público */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,13,12,0.86) 0%, rgba(13,13,12,0.38) 34%, rgba(13,13,12,0) 64%, rgba(13,13,12,0.32) 100%)",
                }}
              />
            </div>

            {/* Header compacto superpuesto sobre la zona superior oscura de la fotografía */}
            <div className="relative z-20 flex items-center justify-between gap-2 px-4 pt-3 sm:px-6 sm:pt-4">
              <Link
                href="/"
                aria-label="Arma tu pogo - Ir al inicio"
                className="inline-flex min-h-11 items-center gap-2 text-foreground transition-opacity hover:opacity-90 sm:gap-2.5"
              >
                <Image
                  src="/branding/arma-tu-pogo-logo.optimized.webp"
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  priority
                  className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                />
                <span aria-hidden="true" className="h-5 w-px bg-foreground/35" />
                <span className="font-display text-[1.25rem] leading-none tracking-[0.04em] text-foreground uppercase sm:text-[1.45rem]">
                  Arma tu pogo
                </span>
              </Link>

              <Link
                href={backHref}
                className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-foreground/90 transition-colors hover:text-foreground sm:text-sm"
              >
                <AppIcon icon={ArrowLeft} size="sm" />
                <span>{backLabel}</span>
              </Link>
            </div>
          </div>

          {/* Enlace Volver al inicio en desktop (alineado al eje del formulario) */}
          <div className={`relative z-10 mx-auto hidden w-full lg:flex ${formColumnWidth}`}>
            <Link
              href={backHref}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <AppIcon icon={ArrowLeft} size="sm" />
              <span>{backLabel}</span>
            </Link>
          </div>

          {/* Cuerpo del formulario: flujo continuo arriba->abajo en mobile, centrado verticalmente en desktop */}
          <div className="relative z-10 flex flex-1 flex-col justify-between px-5 pt-3 pb-7 sm:px-8 sm:pt-5 sm:pb-9 lg:justify-center lg:px-0 lg:py-8">
            <section
              aria-labelledby="auth-title"
              className={`mx-auto w-full ${formColumnWidth}`}
            >
              <header className={headerSpacing}>
                <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-signal-red uppercase sm:text-xs">
                  {eyebrow}
                </p>
                <h1
                  id="auth-title"
                  className="font-editorial-display mt-2 overflow-visible text-[clamp(2.6rem,11.5vw,3.75rem)] font-extrabold leading-[0.94] tracking-[-0.015em] text-foreground uppercase italic lg:mt-2.5 lg:text-[3.35rem]"
                >
                  {mobileTitleAccent ? (
                    <>
                      <span>{mobileTitleAccent.prefix} </span>
                      <span className="relative inline-block px-3 py-0.5 text-ink-dark lg:px-0 lg:py-0 lg:text-foreground">
                        <Image
                          src="/branding/editorial/paper-red.webp"
                          alt=""
                          fill
                          sizes="220px"
                          aria-hidden="true"
                          className="pointer-events-none -z-10 select-none object-fill lg:hidden"
                        />
                        <span className="relative z-10 pr-1.5 lg:pr-0">
                          {mobileTitleAccent.accent}
                        </span>
                      </span>
                    </>
                  ) : (
                    title
                  )}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                  {subtitle}
                </p>
              </header>

              {children}
            </section>

            {/* Cierre editorial regional en mobile/tablet */}
            <p className="relative z-10 mt-8 pt-2 text-center text-[0.6875rem] font-semibold tracking-[0.16em] text-subtle-foreground uppercase sm:tracking-[0.22em] lg:hidden">
              {regionalFooter}
            </p>
          </div>

          {/* Fragmento discreto de editorial-edge.webp en esquina inferior derecha (solo mobile/tablet, no interactivo) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-0 h-36 w-12 select-none overflow-hidden opacity-75 sm:h-44 sm:w-16 lg:hidden"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 98% 92% at 100% 100%, black 42%, rgba(0,0,0,0.45) 70%, transparent 100%)",
              maskImage:
                "radial-gradient(ellipse 98% 92% at 100% 100%, black 42%, rgba(0,0,0,0.45) 70%, transparent 100%)",
            }}
          >
            <Image
              src="/branding/editorial/editorial-edge.webp"
              alt=""
              width={253}
              height={1400}
              className="h-full w-full -scale-x-100 object-cover object-[0%_88%]"
            />
          </div>

          {/* Espaciador inferior sutil para centrado óptico en desktop */}
          <div aria-hidden="true" className="hidden h-6 lg:block" />
        </main>
      </div>
    );
  }

  return (
    <main className="atp-page grid min-h-dvh place-items-center px-4 py-7 sm:py-8">
      <section
        aria-labelledby="auth-title"
        className={`w-full ${size === "wide" ? "max-w-2xl" : "max-w-md"}`}
      >
        <Link
          href="/"
          aria-label="Arma tu pogo - Ir a la cartelera"
          className="mx-auto mb-4 flex w-fit items-center gap-2.5 text-white transition-colors hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
        >
          <Image
            src="/branding/arma-tu-pogo-logo.optimized.webp"
            alt=""
            aria-hidden="true"
            width={64}
            height={64}
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
            loading="eager"
          />
          <span className="atp-heading text-2xl sm:text-3xl">Arma tu pogo</span>
        </Link>

        <div className="atp-panel overflow-hidden border-t-2 border-t-red-600 shadow-2xl shadow-black/40">
          <header className="border-b border-neutral-800 px-5 py-4 sm:px-7 sm:py-5">
            <p className="atp-kicker mb-2">{eyebrow}</p>
            <h1 id="auth-title" className="atp-heading atp-section-title">
              {title}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-neutral-400">
              {subtitle}
            </p>
          </header>

          <div className="px-5 py-5 sm:px-7 sm:py-6">{children}</div>
        </div>
      </section>
    </main>
  );
}
