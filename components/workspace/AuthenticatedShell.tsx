import type { ReactNode } from "react";
import { Footer } from "@/components/shared/Footer";
import { WorkspaceHeader } from "@/components/workspace/WorkspaceHeader";
import { WorkspaceNavigation } from "@/components/workspace/WorkspaceNavigation";
import type { RolUsuario } from "@/lib/types";

interface AuthenticatedShellProps {
  role: RolUsuario;
  user: { name: string; email: string };
  children: ReactNode;
}

export function AuthenticatedShell({ role, user, children }: AuthenticatedShellProps) {
  return (
    <div className="atp-page min-h-screen bg-canvas lg:pl-[14.5rem]">
      <WorkspaceNavigation role={role} user={user} />
      <div className="flex min-h-screen min-w-0 flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <WorkspaceHeader role={role} user={user} />
        {children}
        <Footer />
      </div>
    </div>
  );
}
