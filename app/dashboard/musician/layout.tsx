import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { AuthenticatedShell } from "@/components/workspace/AuthenticatedShell";

export default async function MusicianWorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/auth/login");
  }

  if (user.rol !== "MUSICO") {
    redirect("/dashboard/organizer");
  }

  return (
    <AuthenticatedShell
      role={user.rol}
      user={{ name: `${user.nombre} ${user.apellido}`, email: user.email }}
    >
      {children}
    </AuthenticatedShell>
  );
}
