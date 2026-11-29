import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

interface FooterProps {
  variant?: "compact" | "editorial";
  container?: "default" | "editorial";
  isAuthenticated?: boolean;
  dashboardHref?: string;
}

export function Footer({
  variant = "compact",
  container = "default",
  isAuthenticated = false,
  dashboardHref,
}: FooterProps) {
  const year = new Date().getFullYear();

  if (variant === "editorial") {
    return (
      <footer className="home-editorial-surface relative mt-auto overflow-x-clip border-t border-border-subtle text-muted-foreground">
        <div
          aria-hidden="true"
          className="home-edge-fade-top pointer-events-none absolute bottom-0 left-0 hidden h-full w-10 overflow-hidden xl:block 2xl:w-14"
        >
          <Image
            src="/branding/editorial/editorial-edge.webp"
            alt=""
            width={253}
            height={1400}
            className="h-full w-full object-cover object-left opacity-70"
          />
        </div>

        <div className="atp-editorial-container relative z-10 py-9 sm:py-11">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12">
            {/* Left column: editorial statement + brief product description + CTA */}
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-signal-red uppercase">
                Rosario y Gran Rosario · Música independiente
              </p>

              <h2
                id="footer-editorial-heading"
                className="font-editorial-display mt-2.5 overflow-visible text-[clamp(2.25rem,8vw,3.9rem)] leading-[0.9] tracking-[-0.015em] text-foreground"
              >
                <span className="block pr-1">La escena está viva.</span>
                <span className="relative mt-1.5 inline-block px-[0.24em] py-[0.05em] text-ink-dark">
                  <Image
                    src="/branding/editorial/paper-red.webp"
                    alt=""
                    aria-hidden="true"
                    width={900}
                    height={201}
                    className="pointer-events-none absolute -inset-x-[0.1em] -inset-y-[0.04em] h-[calc(100%+0.08em)] w-[calc(100%+0.2em)] max-w-none object-fill"
                  />
                  <span className="relative z-10 pr-1">Hacé que suene.</span>
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Plataforma de música independiente para conectar bandas, organizadores de recitales
                y público en un solo lugar.
              </p>

              {!isAuthenticated ? (
                <div className="mt-5">
                  <Link
                    href="/auth/register"
                    className="atp-button atp-button-primary min-h-11 px-6 text-sm font-bold sm:text-base"
                  >
                    <span>Sumate al pogo</span>
                    <AppIcon icon={ArrowRight} size="md" />
                  </Link>
                </div>
              ) : dashboardHref ? (
                <div className="mt-5">
                  <Link
                    href={dashboardHref}
                    className="atp-button atp-button-secondary min-h-11 px-5 text-sm font-semibold"
                  >
                    <span>Ir a mi panel</span>
                    <AppIcon icon={ArrowRight} size="sm" />
                  </Link>
                </div>
              ) : null}
            </div>

            {/* Right column: real navigation & auth links */}
            <div className="grid grid-cols-2 gap-6 sm:max-w-sm lg:ml-auto lg:w-full">
              <div>
                <h3 className="text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
                  Explorar
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/events"
                      className="text-muted-foreground transition-colors hover:text-signal-red"
                    >
                      Cartelera
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects"
                      className="text-muted-foreground transition-colors hover:text-signal-red"
                    >
                      Bandas y proyectos
                    </Link>
                  </li>
                </ul>
              </div>

              {!isAuthenticated && (
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
                    Cuenta
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    <li>
                      <Link
                        href="/auth/login"
                        className="text-muted-foreground transition-colors hover:text-signal-red"
                      >
                        Ingresar
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/auth/register"
                        className="text-muted-foreground transition-colors hover:text-signal-red"
                      >
                        Registrarse
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Compact bottom identity & legal bar inside the same unified footer */}
          <div className="mt-8 flex flex-col gap-3.5 border-t border-border-subtle/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              aria-label="Arma tu pogo - Inicio"
              className="inline-flex items-center gap-3 text-foreground transition-colors hover:text-signal-red"
            >
              <Image
                src="/branding/arma-tu-pogo-logo.optimized.webp"
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                loading="eager"
                className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              />
              <span aria-hidden="true" className="h-5 w-px bg-border-subtle" />
              <span
                aria-hidden="true"
                className="font-display text-[1.4rem] leading-none tracking-[0.04em] uppercase sm:text-[1.6rem]"
              >
                ARMA TU POGO
              </span>
            </Link>

            <p className="text-xs leading-relaxed text-subtle-foreground">
              Rosario, Argentina · © {year} Arma tu pogo. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  const containerClass =
    container === "editorial" ? "atp-editorial-container" : "atp-container";

  return (
    <footer className="mt-auto overflow-x-clip border-t border-border-subtle/80 bg-canvas text-muted-foreground">
      <div
        className={`${containerClass} flex flex-col items-center gap-3 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-left`}
      >
        <Link
          href="/"
          aria-label="Arma tu pogo - Inicio"
          className="inline-flex min-h-10 shrink-0 items-center gap-2.5 text-foreground transition-colors hover:text-signal-red"
        >
          <Image
            src="/branding/arma-tu-pogo-logo.optimized.webp"
            alt=""
            aria-hidden="true"
            width={36}
            height={36}
            className="h-8 w-8 object-contain sm:h-9 sm:w-9"
          />
          <span aria-hidden="true" className="h-5 w-px bg-border-subtle" />
          <span
            aria-hidden="true"
            className="font-display text-[1.25rem] leading-none tracking-[0.04em] uppercase sm:text-[1.45rem]"
          >
            ARMA TU POGO
          </span>
        </Link>

        <p className="text-xs leading-relaxed text-subtle-foreground">
          Rosario, Argentina · © {year} Arma tu pogo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
