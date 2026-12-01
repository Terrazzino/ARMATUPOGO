import { Music2 } from "lucide-react";
import { DeferredCreateProjectModal } from "@/components/projects/DeferredCreateProjectModal";
import { ProjectCard, type DashboardProjectCardProject } from "@/components/projects/ProjectCard";
import { AppIcon } from "@/components/shared/Icon";

interface MusicianProjectsViewProps {
  projects: DashboardProjectCardProject[];
}

export function MusicianProjectsView({ projects }: MusicianProjectsViewProps) {
  const totalCount = projects.length;
  const countLabel = totalCount === 1 ? "proyecto registrado" : "proyectos registrados";

  return (
    <main className="atp-workspace-container w-full flex-1 space-y-6 py-6 sm:space-y-8 sm:py-8">
      {/* Encabezado de pantalla */}
      <header className="space-y-4 border-b border-border-subtle/70 pb-5 sm:pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.2em] text-signal-red uppercase">
              Tu música, tus proyectos
            </p>
            <h1 className="font-editorial-display mt-1.5 text-[clamp(2.1rem,4.8vw,3.1rem)] leading-[0.94] tracking-[-0.015em] text-foreground uppercase italic">
              Mis proyectos musicales
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Administrá tus bandas y propuestas artísticas.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:shrink-0 lg:gap-6">
            {/* Cantidad real de proyectos */}
            <div className="flex items-center gap-2.5 lg:border-l lg:border-border-subtle lg:pl-5">
              <AppIcon
                icon={Music2}
                size="sm"
                className="shrink-0 text-signal-red lg:hidden"
              />
              <span className="atp-mono text-xl font-bold leading-none text-foreground lg:text-3xl">
                {totalCount}
              </span>
              <span className="text-sm text-muted-foreground lg:max-w-[7.5rem] lg:text-[0.6875rem] lg:font-semibold lg:leading-tight lg:tracking-[0.08em] lg:text-subtle-foreground lg:uppercase">
                {countLabel}
              </span>
            </div>

            {/* CTA principal */}
            <div className="w-full sm:w-auto [&>button.atp-button]:min-h-11 [&>button.atp-button]:w-full sm:[&>button.atp-button]:w-auto">
              <DeferredCreateProjectModal />
            </div>
          </div>
        </div>
      </header>

      {/* Listado / Estado vacío */}
      {totalCount === 0 ? (
        <section
          aria-label="Sin proyectos registrados"
          className="flex flex-col items-center justify-center rounded-md border border-dashed border-border-subtle bg-surface px-6 py-12 text-center sm:py-16"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border-subtle bg-surface-elevated text-signal-red">
            <AppIcon icon={Music2} size="lg" />
          </div>
          <h2 className="atp-heading mt-4 text-2xl sm:text-[1.75rem]">
            Aún no registraste ningún proyecto
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Creá tu primera banda o propuesta solista para postularte a fechas en vivo,
            negociar condiciones y recibir invitaciones de organizadores.
          </p>
          <div className="mt-6 w-full sm:w-auto [&>button.atp-button]:min-h-11 [&>button.atp-button]:w-full sm:[&>button.atp-button]:w-auto">
            <DeferredCreateProjectModal />
          </div>
        </section>
      ) : (
        <section aria-label="Listado de proyectos musicales">
          <div
            className={
              totalCount === 1
                ? "grid max-w-[33.5rem] grid-cols-1 gap-4"
                : "grid max-w-[68rem] grid-cols-1 gap-4 xl:grid-cols-2"
            }
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="dashboard"
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
