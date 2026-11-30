"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, UserRound } from "lucide-react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { AppIcon } from "@/components/shared/Icon";
import type { RolUsuario } from "@/lib/types";

interface WorkspaceHeaderProps {
  role: RolUsuario;
  user: { name: string; email: string };
}

export function WorkspaceHeader({ role, user }: WorkspaceHeaderProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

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

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas">
      <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Arma tu pogo - Inicio" className="inline-flex min-h-11 items-center gap-2.5 text-foreground lg:hidden">
          <Image src="/branding/arma-tu-pogo-logo.optimized.webp" alt="" width={36} height={36} className="h-9 w-9 object-contain" priority />
          <span className="font-display text-xl leading-none tracking-[0.04em] uppercase">Arma tu pogo</span>
        </Link>
        <p className="hidden font-display text-xl tracking-[0.045em] text-foreground uppercase lg:block">{role === "MUSICO" ? "Panel de músico" : "Panel de organizador"}</p>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <NotificationBell />
          <div className="relative lg:hidden" ref={containerRef}>
            <button ref={triggerRef} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-haspopup="menu" aria-label="Abrir acciones de cuenta" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-sm text-muted-foreground hover:bg-surface-hover hover:text-foreground">
              <AppIcon icon={UserRound} size="md" />
              <AppIcon icon={ChevronDown} size="sm" className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
              <div role="dialog" aria-label="Acciones de cuenta" className="absolute right-0 z-50 mt-2 w-[min(18rem,calc(100vw-2rem))] border border-border-subtle bg-surface-elevated p-3 shadow-[var(--shadow-popover)]">
                <div className="border-b border-border-subtle px-1 pb-3">
                  <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
                <LogoutButton variant="workspace-menu" />
              </div>
            )}
          </div>
          <div className="hidden min-w-0 items-center gap-2 border-l border-border-subtle pl-3 lg:flex">
            <span className="max-w-44 truncate text-sm font-medium text-foreground">{user.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
