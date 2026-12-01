import { redirect } from "next/navigation";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { getMyProjects } from "@/app/actions/projects";
import { getMyContracts, getMyPendingPostulations } from "@/app/actions/contracts";
import { getUserReputation } from "@/app/actions/ratings";
import { MusicianEngagements } from "@/components/contracts/MusicianEngagements";
import { MusicianDashboardOverview } from "@/components/dashboard/MusicianDashboardOverview";
import { DashboardSectionHeader } from "@/components/dashboard/DashboardSectionHeader";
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
    <main className="atp-workspace-container w-full flex-1 space-y-8 py-6 sm:space-y-10 sm:py-8">
      <MusicianDashboardOverview
        firstName={user.nombre}
        overview={overview}
      />

      <section
        id="musician-activity"
        className="scroll-mt-20 space-y-4 border-t border-border-subtle/70 pt-8"
        aria-labelledby="musician-negotiations-title"
      >
        <DashboardSectionHeader
          headingId="musician-negotiations-title"
          title="Mis Fechas y Contrataciones"
          description="Consultá tus acuerdos confirmados, postulaciones y negociaciones activas"
        />

        <MusicianEngagements
          contracts={contracts}
          postulations={postulations}
          currentUserId={user.id}
        />
      </section>
    </main>
  );
}
