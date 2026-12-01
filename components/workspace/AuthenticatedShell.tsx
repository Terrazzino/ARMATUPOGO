import type { ReactNode } from "react";
import { WorkspaceHeader } from "@/components/workspace/WorkspaceHeader";
import { WorkspaceNavigation } from "@/components/workspace/WorkspaceNavigation";
import type { WorkspaceItemId } from "@/lib/workspace-navigation";
import type { RolUsuario } from "@/lib/types";

interface AuthenticatedShellProps {
  role: RolUsuario;
  user: { name: string; email: string };
  sectionTitle?: string;
  activeItemOverride?: WorkspaceItemId;
  children: ReactNode;
}

export function AuthenticatedShell({
  role,
  user,
  sectionTitle,
  activeItemOverride,
  children,
}: AuthenticatedShellProps) {
  const year = new Date().getFullYear();

  return (
    <div className="atp-page min-h-screen bg-canvas lg:pl-[14.5rem]">
      <WorkspaceNavigation role={role} user={user} activeItemOverride={activeItemOverride} />
      <div className="flex min-h-screen min-w-0 flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <WorkspaceHeader role={role} user={user} sectionTitle={sectionTitle} />
        {children}
        <footer className="mt-auto border-t border-border-subtle/50 bg-canvas">
          <div className="atp-workspace-container flex flex-wrap items-center justify-between gap-2 py-3 text-xs text-subtle-foreground">
            <span>Arma tu pogo · Rosario, Argentina</span>
            <span>© {year} Todos los derechos reservados.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
