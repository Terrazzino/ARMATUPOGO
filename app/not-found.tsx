import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";

export default function NotFound() {
  return (
    <div className="atp-page flex min-h-screen flex-col">
      <header className="border-b border-border-subtle bg-canvas">
        <div className="atp-container flex min-h-16 items-center">
          <Link
            href="/"
            aria-label="Arma tu pogo - Inicio"
            className="inline-flex min-h-11 items-center gap-2.5 text-foreground transition-colors hover:text-signal-red"
          >
            <Image
              src="/branding/arma-tu-pogo-logo.optimized.webp"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              loading="eager"
            />
            <span className="atp-heading text-2xl">Arma tu pogo</span>
          </Link>
        </div>
      </header>

      <main className="atp-container flex flex-1 items-center justify-center py-14 sm:py-20">
        <section
          aria-labelledby="not-found-heading"
          className="w-full max-w-xl rounded-md border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <p className="atp-mono text-xs font-semibold uppercase tracking-[0.14em] text-signal-red">
            Error 404
          </p>
          <h1 id="not-found-heading" className="atp-heading atp-page-title mt-2">
            Esta fecha no está en cartelera
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            La página, el recital o el proyecto musical que buscás no existe o ya no está disponible públicamente.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/" className="atp-button atp-button-primary text-sm">
              <AppIcon icon={ArrowLeft} size="sm" />
              <span>Ir a la cartelera</span>
            </Link>
            <Link href="/projects" className="atp-button atp-button-secondary text-sm">
              <AppIcon icon={Compass} size="sm" />
              <span>Explorar bandas</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
