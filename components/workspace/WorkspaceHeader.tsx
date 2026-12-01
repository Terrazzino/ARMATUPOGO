"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, UserRound } from "lucide-react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { AppIcon } from "@/components/shared/Icon";
import {
  WORKSPACE_HASH_CHANGE_EVENT,
  normalizeHash,
  resolveWorkspaceSectionTitle,
} from "@/lib/workspace-navigation";
import type { RolUsuario } from "@/lib/types";

interface WorkspaceHeaderProps {
  role: RolUsuario;
  user: { name: string; email: string };
  sectionTitle?: string;
}

export function WorkspaceHeader({ role, user, sectionTitle }: WorkspaceHeaderProps) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const currentSection = resolveWorkspaceSectionTitle(role, pathname, hash, sectionTitle);

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle/70 bg-canvas">
      <div className="atp-workspace-container flex min-h-14 items-center justify-between gap-3">
        {/* Mobile brand */}
        <Link
          href="/"
          aria-label="Arma tu pogo - Inicio"
          className="inline-flex min-h-11 items-center gap-2 text-foreground lg:hidden"
        >
          <Image
            src="/branding/arma-tu-pogo-logo.optimized.webp"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
            priority
          />
          <span className="font-display text-[1.2rem] leading-none tracking-[0.04em] text-foreground uppercase">
            Arma tu pogo
          </span>
        </Link>

        {/* Desktop current section indicator (avoids repeating "Panel de músico") */}
        <div className="hidden min-w-0 items-center gap-2.5 lg:flex">
          <span aria-hidden="true" className="h-3.5 w-[3px] rounded-xs bg-brand-red" />
          <p className="truncate text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            {currentSection}
          </p>
        </div>

        {/* Right actions: notifications + account menu (desktop and mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <NotificationBell />
          <div className="relative" ref={containerRef}>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-haspopup="menu"
              aria-label="Abrir acciones de cuenta"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-sm px-2 text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-focus-ring"
            >
              <AppIcon icon={UserRound} size="md" />
              <span className="hidden max-w-44 truncate text-sm font-medium text-foreground lg:inline">
                {user.name}
              </span>
              <AppIcon
                icon={ChevronDown}
                size="sm"
                className={`transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
            {open && (
              <div
                role="dialog"
                aria-label="Acciones de cuenta"
                className="absolute right-0 z-50 mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-sm border border-border-subtle bg-surface-elevated p-3 shadow-[var(--shadow-popover)]"
              >
                <div className="border-b border-border-subtle px-1 pb-3">
                  <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
                <LogoutButton variant="workspace-menu" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
