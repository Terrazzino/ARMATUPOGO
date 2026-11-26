"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { Footer } from "@/components/shared/Footer";
import { AppIcon } from "@/components/shared/Icon";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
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
          aria-labelledby="error-heading"
          className="w-full max-w-xl rounded-md border border-border-subtle bg-surface p-6 sm:p-8"
        >
          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-danger-border bg-danger-bg text-danger-text">
            <AppIcon icon={AlertTriangle} size="md" />
          </div>
          <p className="atp-kicker">Error inesperado</p>
          <h1 id="error-heading" className="atp-heading atp-page-title mt-2">
            Algo salió mal
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            No pudimos cargar esta pantalla en este momento. Probá reintentar o volvé a la cartelera principal.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="primary"
              onClick={reset}
              leftIcon={<AppIcon icon={RotateCcw} size="sm" />}
            >
              Reintentar
            </Button>
            <Link href="/" className="atp-button atp-button-secondary text-sm">
              Volver a la cartelera
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
