import type { RolUsuario } from "@/lib/types";

export type WorkspaceItemId = "panel" | "discovery" | "projects" | "activity";

export interface WorkspaceNavItem {
  id: WorkspaceItemId;
  label: string;
  shortLabel: string;
  href: string;
  hash: string;
}

export function getWorkspaceNavigation(role: RolUsuario): WorkspaceNavItem[] {
  const dashboardHref = role === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";
  const discoveryHref = role === "MUSICO" ? "/events" : "/projects";
  const projectsHref =
    role === "MUSICO" ? "/dashboard/musician/projects" : `${dashboardHref}#musician-projects`;
  const projectsHash = role === "MUSICO" ? "" : "#musician-projects";

  return [
    {
      id: "panel",
      label: "Mi panel",
      shortLabel: "Panel",
      href: dashboardHref,
      hash: "",
    },
    {
      id: "discovery",
      label: role === "MUSICO" ? "Buscar fechas" : "Buscar bandas",
      shortLabel: "Buscar",
      href: discoveryHref,
      hash: "",
    },
    {
      id: "projects",
      label: "Mis proyectos",
      shortLabel: "Proyectos",
      href: projectsHref,
      hash: projectsHash,
    },
    {
      id: "activity",
      label: "Mi actividad",
      shortLabel: "Actividad",
      href: `${dashboardHref}#musician-activity`,
      hash: "#musician-activity",
    },
  ];
}

export function normalizeHash(hash: string | null | undefined): string {
  if (!hash) return "";
  const trimmed = hash.trim();
  if (!trimmed || trimmed === "#") return "";
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
}

export function resolveActiveWorkspaceItem(
  role: RolUsuario,
  pathname: string,
  hash: string
): WorkspaceItemId | null {
  const normalizedHash = normalizeHash(hash);
  const discoveryPath = role === "MUSICO" ? "/events" : "/projects";
  const dashboardPath = role === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";

  if (pathname === discoveryPath || pathname.startsWith(`${discoveryPath}/`)) {
    return "discovery";
  }

  if (
    role === "MUSICO" &&
    (pathname === "/dashboard/musician/projects" ||
      pathname.startsWith("/dashboard/musician/projects/"))
  ) {
    return "projects";
  }

  if (pathname === dashboardPath || pathname.startsWith(`${dashboardPath}/`)) {
    if (normalizedHash === "#musician-activity") return "activity";
    if (role !== "MUSICO" && normalizedHash === "#musician-projects") return "projects";
    return "panel";
  }

  return null;
}

export function resolveWorkspaceSectionTitle(
  role: RolUsuario,
  pathname: string,
  hash: string,
  overrideTitle?: string
): string {
  if (overrideTitle) return overrideTitle;

  const discoveryPath = role === "MUSICO" ? "/events" : "/projects";
  if (pathname.startsWith(`${discoveryPath}/`)) {
    return role === "MUSICO" ? "Detalle del recital" : "Perfil artístico";
  }

  const activeItem = resolveActiveWorkspaceItem(role, pathname, hash);
  const items = getWorkspaceNavigation(role);
  const matched = items.find((item) => item.id === activeItem);
  if (matched) return matched.label;

  return role === "MUSICO" ? "Mi panel" : "Panel de organizador";
}

export const WORKSPACE_HASH_CHANGE_EVENT = "atp:workspace-hash-change";

export function dispatchWorkspaceHashChange(hash: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<string>(WORKSPACE_HASH_CHANGE_EVENT, {
      detail: normalizeHash(hash),
    })
  );
}
