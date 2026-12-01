"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarSearch, FolderKanban, LayoutDashboard, ListMusic } from "lucide-react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { AppIcon } from "@/components/shared/Icon";
import {
  WORKSPACE_HASH_CHANGE_EVENT,
  dispatchWorkspaceHashChange,
  getWorkspaceNavigation,
  normalizeHash,
  resolveActiveWorkspaceItem,
  type WorkspaceItemId,
  type WorkspaceNavItem,
} from "@/lib/workspace-navigation";
import type { RolUsuario } from "@/lib/types";

interface WorkspaceNavigationProps {
  role: RolUsuario;
  user: { name: string; email: string };
  activeItemOverride?: WorkspaceItemId;
}

const icons = {
  panel: LayoutDashboard,
  discovery: CalendarSearch,
  projects: FolderKanban,
  activity: ListMusic,
};

function useActiveWorkspaceItem(role: RolUsuario): WorkspaceItemId | null {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncFromLocation = () => setHash(normalizeHash(window.location.hash));
    const syncFromCustomEvent = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setHash(normalizeHash(customEvent.detail));
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener(WORKSPACE_HASH_CHANGE_EVENT, syncFromCustomEvent);

    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener(WORKSPACE_HASH_CHANGE_EVENT, syncFromCustomEvent);
    };
  }, [pathname]);

  return resolveActiveWorkspaceItem(role, pathname, hash);
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("es-AR");
}

export function WorkspaceNavigation({
  role,
  user,
  activeItemOverride,
}: WorkspaceNavigationProps) {
  const pathname = usePathname();
  const items = getWorkspaceNavigation(role);
  const detectedActiveItem = useActiveWorkspaceItem(role);
  const activeItem = activeItemOverride ?? detectedActiveItem;
  const dashboardPath = role === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";

  function handleNavClick(item: WorkspaceNavItem, event: MouseEvent<HTMLAnchorElement>) {
    const isSameDashboard =
      pathname === dashboardPath &&
      (item.href === dashboardPath || item.href.startsWith(`${dashboardPath}#`));

    if (isSameDashboard) {
      event.preventDefault();
      if (item.hash) {
        if (window.location.hash !== item.hash) {
          window.history.pushState(null, "", item.href);
        }
        const target = document.getElementById(item.hash.slice(1));
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        if (window.location.hash) {
          window.history.pushState(null, "", dashboardPath);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      dispatchWorkspaceHashChange(item.hash);
      return;
    }

    dispatchWorkspaceHashChange(item.hash);
  }

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[14.5rem] flex-col border-r border-border-subtle/80 bg-surface lg:flex">
        {/* Brand & role header */}
        <div className="border-b border-border-subtle/70 px-4 pb-4 pt-4">
          <Link
            href="/"
            aria-label="Arma tu pogo - Inicio"
            className="group inline-flex min-h-11 items-center gap-2.5 text-foreground transition-colors hover:text-signal-red"
          >
            <Image
              src="/branding/arma-tu-pogo-logo.optimized.webp"
              alt=""
              width={38}
              height={38}
              className="h-9 w-9 shrink-0 object-contain"
              priority
            />
            <span aria-hidden="true" className="h-6 w-px bg-border-subtle/80" />
            <span className="font-display text-[1.35rem] leading-none tracking-[0.045em] text-foreground uppercase">
              Arma tu pogo
            </span>
          </Link>
          <p className="mt-3 pl-0.5 text-[0.6875rem] font-semibold tracking-[0.18em] text-subtle-foreground uppercase">
            {role === "MUSICO" ? "Panel de músico" : "Panel de organizador"}
          </p>
        </div>

        {/* Primary navigation */}
        <nav aria-label="Navegación del espacio de trabajo" className="relative z-10 space-y-1.5 px-3 py-4">
          {items.map((item) => {
            const active = activeItem === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(item, event)}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-h-11 items-center gap-3 rounded-sm px-3 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring ${
                  active
                    ? "border border-danger-border/45 bg-danger-bg font-semibold text-foreground"
                    : "border border-transparent font-medium text-[#C5C1BA] hover:bg-surface-hover/80 hover:text-foreground"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-xs bg-brand-red"
                  />
                )}
                <AppIcon
                  icon={icons[item.id]}
                  size="md"
                  className={
                    active
                      ? "text-signal-red"
                      : "text-muted-foreground transition-colors group-hover:text-foreground"
                  }
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Subtle monochrome rock motif in lower breathing space */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-auto flex flex-1 items-end justify-center overflow-hidden px-6 pb-3 select-none"
        >
          <div
            className="relative h-36 w-36 opacity-[0.13] grayscale"
            style={{
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.5) 62%, transparent 100%)",
              maskImage:
                "linear-gradient(to top, rgba(0, 0, 0, 0.92) 0%, rgba(0, 0, 0, 0.5) 62%, transparent 100%)",
            }}
          >
            <Image
              src="/branding/valoracion-256.webp"
              alt=""
              fill
              sizes="128px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* Account & logout footer */}
        <div className="relative z-10 border-t border-border-subtle/80 bg-surface px-3 pb-3.5 pt-3.5">
          <div className="flex min-w-0 items-center gap-2.5 px-1.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated text-xs font-bold text-foreground"
              aria-hidden="true"
            >
              {initials(user.name)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-xs text-subtle-foreground">{user.email}</p>
            </div>
          </div>
          <LogoutButton variant="workspace" />
        </div>
      </aside>

      {/* Mobile bottom navigation */}
      <nav
        aria-label={`Navegación principal ${role === "MUSICO" ? "del músico" : "del organizador"}`}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border-subtle bg-surface lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {items.map((item) => {
          const active = activeItem === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={(event) => handleNavClick(item, event)}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-1 text-[0.7rem] transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus-ring ${
                active
                  ? "font-semibold text-foreground"
                  : "font-medium text-[#B8B4AD] hover:text-foreground"
              }`}
            >
              {active && (
                <span aria-hidden="true" className="absolute inset-x-5 top-0 h-0.5 rounded-b-xs bg-brand-red" />
              )}
              <AppIcon
                icon={icons[item.id]}
                size="md"
                className={active ? "text-signal-red" : "text-muted-foreground"}
              />
              <span className="max-w-full truncate">{item.shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
