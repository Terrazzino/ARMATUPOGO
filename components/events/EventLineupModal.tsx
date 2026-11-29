"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Users } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";
import { Modal } from "@/components/shared/Modal";

export interface LineupProject {
  id: string;
  nombre: string;
  genero: string;
  links: Array<{ label: string; url: string }>;
}

interface EventLineupModalProps {
  eventTitle: string;
  projects: LineupProject[];
  variant?: "default" | "editorial";
}

export function EventLineupModal({
  eventTitle,
  projects,
  variant = "default",
}: EventLineupModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      {variant === "editorial" ? (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-9 w-fit items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-elevated/80 px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-border-control hover:text-signal-red"
        >
          <AppIcon icon={Users} size="sm" className="text-signal-red" />
          <span>
            {projects.length > 0
              ? `Ver bandas (${projects.length})`
              : "Bandas de la noche"}
          </span>
        </button>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex min-h-11 flex-1 items-center justify-center border border-neutral-600 px-2 py-2 text-xs font-bold text-white transition-colors hover:border-red-500 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:min-h-10"
        >
          Bandas de la noche
        </button>
      )}

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        eyebrow="Line-up confirmado"
        title={eventTitle}
        closeLabel="Cerrar bandas de la noche"
        returnFocusRef={triggerRef}
      >
        <div className="space-y-3">
          {projects.length === 0 ? (
            <p className="atp-empty-state text-left text-sm">
              Todavía no hay bandas confirmadas públicamente para esta fecha.
            </p>
          ) : (
            projects.map((project, index) => (
              <article
                key={project.id}
                className="rounded-sm border border-border-subtle border-l-2 border-l-brand-red bg-surface-elevated p-4"
              >
                <p className="atp-mono text-xs font-semibold uppercase tracking-widest text-subtle-foreground">
                  Banda {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="atp-heading mt-1 text-xl text-foreground">{project.nombre}</h3>
                <p className="text-sm text-muted-foreground">{project.genero}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  <Link
                    href={`/projects/${project.id}`}
                    className="font-semibold text-signal-red hover:text-signal-red-hover hover:underline"
                  >
                    Ver perfil
                  </Link>
                  {project.links.map((link) => (
                    <a
                      key={`${project.id}-${link.label}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted-foreground hover:text-foreground hover:underline"
                    >
                      {link.label}
                      <span className="sr-only"> (abre en una pestaña nueva)</span>
                    </a>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      </Modal>
    </>
  );
}
