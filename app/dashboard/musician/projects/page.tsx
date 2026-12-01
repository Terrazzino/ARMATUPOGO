import { redirect } from "next/navigation";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { getMyProjects } from "@/app/actions/projects";
import { MusicianProjectsView } from "@/components/projects/MusicianProjectsView";

export const metadata = {
  title: "Mis Proyectos Musicales - Arma tu pogo",
  description: "Administrá tus bandas y propuestas artísticas en Arma tu pogo",
};

export default async function MusicianProjectsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/login");
  }

  if (user.rol !== "MUSICO") {
    redirect("/dashboard/organizer");
  }

  const projects = await getMyProjects();

  return <MusicianProjectsView projects={projects} />;
}
