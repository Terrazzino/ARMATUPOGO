import { redirect } from "next/navigation";
import { Music } from "lucide-react";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { getMyProjects } from "@/app/actions/projects";
import { getMyContracts, getMyPendingPostulations } from "@/app/actions/contracts";
import { getUserReputation } from "@/app/actions/ratings";
import { AuthenticatedShell } from "@/components/workspace/AuthenticatedShell";
import { AppIcon } from "@/components/shared/Icon";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { DeferredCreateProjectModal } from "@/components/projects/DeferredCreateProjectModal";
import { MusicianEngagements } from "@/components/contracts/MusicianEngagements";
import { MusicianDashboardOverview } from "@/components/dashboard/MusicianDashboardOverview";
import { DashboardSectionHeader } from "@/components/dashboard/DashboardSectionHeader";
import { DashboardEmptyState } from "@/components/dashboard/DashboardEmptyState";
import { buildMusicianDashboardOverview } from "@/lib/musician-dashboard-overview";

export const metadata = {
  title: "Panel de Músico - Arma tu pogo",
  description: "Administra tus proyectos musicales y negociaciones de recitales",
};

export default async function MusicianDashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/login");
  }

  if (user.rol !== "MUSICO") {
    redirect("/dashboard/organizer");
  }

  const [projects, contracts, postulations, reputation] = await Promise.all([
    getMyProjects(),
    getMyContracts(),
    getMyPendingPostulations(),
    getUserReputation(user.id),
  ]);

  const overview = buildMusicianDashboardOverview({
    projects,
    contracts,
    postulations,
    reputation,
    currentUserId: user.id,
  });

  return (
    <AuthenticatedShell
      role={user.rol}
      user={{ name: `${user.nombre} ${user.apellido}`, email: user.email }}
    >
      <main className="atp-workspace-container w-full flex-1 space-y-8 py-6 sm:space-y-10 sm:py-8">
        <MusicianDashboardOverview
          firstName={user.nombre}
          overview={overview}
        />

        <section
          id="musician-projects"
          className="scroll-mt-20 space-y-4 border-t border-border-subtle/70 pt-8"
          aria-labelledby="musician-projects-title"
        >
          <DashboardSectionHeader
            headingId="musician-projects-title"
            title="Mis Proyectos Musicales"
            description="Administra las bandas y propuestas artísticas de tu cuenta"
            action={<DeferredCreateProjectModal />}
          />

          {projects.length === 0 ? (
            <DashboardEmptyState
              icon={<AppIcon icon={Music} size="lg" className="h-10 w-10 text-muted-foreground" />}
              title="Aún no registraste ninguna banda"
              description="Creá tu primer proyecto musical para poder postularte a las fechas disponibles."
              action={<DeferredCreateProjectModal />}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="dashboard"
                />
              ))}
            </div>
          )}
        </section>

        <section id="musician-activity" className="scroll-mt-20 space-y-4" aria-labelledby="musician-negotiations-title">
          <DashboardSectionHeader
            headingId="musician-negotiations-title"
            title="Mis Fechas y Contrataciones"
            description="Consulta tus acuerdos confirmados, postulaciones y negociaciones activas"
          />

          <MusicianEngagements
            contracts={contracts}
            postulations={postulations}
            currentUserId={user.id}
          />
        </section>
      </main>
    </AuthenticatedShell>
  );
}
