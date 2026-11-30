"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarSearch, FolderKanban, LayoutDashboard, ListMusic } from "lucide-react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { AppIcon } from "@/components/shared/Icon";
import type { RolUsuario } from "@/lib/types";

type WorkspaceItemId = "panel" | "discovery" | "projects" | "activity";

interface WorkspaceNavigationProps {
  role: RolUsuario;
  user: { name: string; email: string };
}

const icons = {
  panel: LayoutDashboard,
  discovery: CalendarSearch,
  projects: FolderKanban,
  activity: ListMusic,
};

function getNavigation(role: RolUsuario) {
  const dashboardHref = role === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";
  return [
    { id: "panel" as const, label: "Mi panel", shortLabel: "Panel", href: dashboardHref },
    { id: "discovery" as const, label: role === "MUSICO" ? "Buscar fechas" : "Buscar bandas", shortLabel: "Buscar", href: role === "MUSICO" ? "/events" : "/projects" },
    { id: "projects" as const, label: "Mis proyectos", shortLabel: "Proyectos", href: `${dashboardHref}#musician-projects` },
    { id: "activity" as const, label: "Mi actividad", shortLabel: "Actividad", href: `${dashboardHref}#musician-activity` },
  ];
}

function useActiveWorkspaceItem(role: RolUsuario): WorkspaceItemId | null {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  if (pathname === (role === "MUSICO" ? "/events" : "/projects")) return "discovery";
  if (pathname.startsWith(role === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer")) {
    if (hash === "#musician-projects") return "projects";
    if (hash === "#musician-activity") return "activity";
    return "panel";
  }
  return null;
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("es-AR");
}

export function WorkspaceNavigation({ role, user }: WorkspaceNavigationProps) {
  const items = getNavigation(role);
  const activeItem = useActiveWorkspaceItem(role);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[14.5rem] flex-col border-r border-border-subtle bg-surface lg:flex">
        <div className="border-b border-border-subtle px-5 py-5">
          <Link href="/" aria-label="Arma tu pogo - Inicio" className="inline-flex min-h-11 items-center gap-3 text-foreground hover:text-signal-red">
            <Image src="/branding/arma-tu-pogo-logo.optimized.webp" alt="" width={42} height={42} className="h-10 w-10 object-contain" priority />
            <span aria-hidden="true" className="h-7 w-px bg-border-subtle" />
            <span className="font-display text-[1.35rem] leading-none tracking-[0.045em] uppercase">Arma tu pogo</span>
          </Link>
          <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            {role === "MUSICO" ? "Panel de músico" : "Panel de organizador"}
          </p>
        </div>

        <nav aria-label="Navegación del espacio de trabajo" className="flex-1 space-y-1 px-3 py-5">
          {items.map((item) => {
            const active = activeItem === item.id;
            return (
              <Link key={item.id} href={item.href} aria-current={active ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-sm px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring ${active ? "bg-primary-action text-foreground" : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"}`}>
                <AppIcon icon={icons[item.id]} size="md" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border-subtle p-4">
          <div className="flex min-w-0 items-center gap-3 px-1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-xs font-bold text-foreground" aria-hidden="true">{initials(user.name)}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">Mi cuenta</p>
            </div>
          </div>
          <LogoutButton variant="workspace" />
        </div>
      </aside>

      <nav aria-label={`Navegación principal ${role === "MUSICO" ? "del músico" : "del organizador"}`} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border-subtle bg-surface lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        {items.map((item) => {
          const active = activeItem === item.id;
          return (
            <Link key={item.id} href={item.href} aria-current={active ? "page" : undefined} className={`relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring ${active ? "text-signal-red" : "text-muted-foreground hover:text-foreground"}`}>
              <AppIcon icon={icons[item.id]} size="md" />
              <span className="max-w-full truncate">{item.shortLabel}</span>
              {active && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 bg-signal-red" />}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
