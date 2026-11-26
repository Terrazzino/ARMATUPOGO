import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-canvas py-7 text-muted-foreground sm:py-8">
      <div className="atp-editorial-container grid grid-cols-1 gap-6 md:grid-cols-[1.25fr_1fr_1fr] md:items-start md:gap-8">
        <div>
          <Link
            href="/"
            aria-label="Arma tu pogo - Inicio"
            className="inline-flex items-center gap-3 text-foreground transition-colors hover:text-signal-red"
          >
            <Image
              src="/branding/arma-tu-pogo-logo.optimized.webp"
              alt=""
              aria-hidden="true"
              width={36}
              height={36}
              className="h-9 w-9 object-contain"
            />
            <span aria-hidden="true" className="h-5 w-px bg-border-subtle" />
            <span
              aria-hidden="true"
              className="font-display text-2xl leading-none tracking-[0.04em] uppercase"
            >
              ARMA TU POGO
            </span>
          </Link>
          <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Plataforma de música independiente para conectar bandas, organizadores de recitales y
            público en un solo lugar.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
            Explorar
          </h2>
          <ul className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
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
            <li>
              <Link
                href="/#como-funciona"
                className="text-muted-foreground transition-colors hover:text-signal-red"
              >
                ¿Cómo funciona?
              </Link>
            </li>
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

        <div className="flex flex-col justify-between gap-3 md:items-end md:text-right">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.08em] text-foreground uppercase">
              Escena local
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Rosario y Gran Rosario · Rock y géneros independientes.
            </p>
          </div>
          <p className="text-xs text-subtle-foreground">
            © {new Date().getFullYear()} Arma tu pogo. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
