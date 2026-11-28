"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";
import { LogoutButton } from "@/components/auth/LogoutButton";
import type { RolUsuario } from "@/lib/types";

const PUBLIC_NAV_ITEMS = [
  {
    href: "/events",
    label: "Cartelera",
    match: (p: string) => p === "/" || p === "/events" || p.startsWith("/events/"),
  },
  {
    href: "/projects",
    label: "Bandas y proyectos",
    match: (p: string) => p === "/projects" || p.startsWith("/projects/"),
  },
] as const;

interface PublicNavigationProps {
  user: {
    rol: RolUsuario;
  } | null;
  dashboardHref: string;
}

export function PublicNavigationLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex xl:gap-10">
      {PUBLIC_NAV_ITEMS.map((item) => {
        const isActive = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative inline-flex min-h-11 items-center whitespace-nowrap py-2 text-[0.9375rem] tracking-[0.01em] transition-colors ${
              isActive
                ? "font-semibold text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-brand-red"
                : "font-medium text-muted-foreground hover:text-foreground"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobilePublicMenu({ user, dashboardHref }: PublicNavigationProps) {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const isOpen = openForPathname === pathname;

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenForPathname(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpenForPathname((prev) => (prev === pathname ? null : pathname))}
        aria-expanded={isOpen}
        aria-controls="mobile-public-nav"
        aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-subtle bg-surface text-foreground transition-colors hover:border-border-control hover:bg-surface-hover"
      >
        <AppIcon icon={isOpen ? X : Menu} size="md" />
      </button>

      {isOpen && (
        <div
          id="mobile-public-nav"
          className="fixed inset-x-0 top-[4.25rem] z-40 border-b border-border-subtle bg-canvas shadow-[var(--shadow-popover)] sm:top-[4.75rem]"
        >
          <nav
            aria-label="Menú móvil"
            className="atp-editorial-container flex flex-col gap-1 py-4"
          >
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPathname(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between rounded-sm px-3 text-[0.9375rem] transition-colors ${
                    isActive
                      ? "border-l-2 border-l-brand-red bg-surface font-semibold text-foreground"
                      : "font-medium text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-3">
              {user ? (
                <>
                  <Link
                    href={dashboardHref}
                    onClick={() => setOpenForPathname(null)}
                    className="atp-button atp-button-primary w-full text-sm"
                  >
                    Mi Panel ({user.rol === "MUSICO" ? "Músico" : "Organizador"})
                  </Link>
                  <div className="flex justify-stretch [&>button]:w-full">
                    <LogoutButton variant="public" />
                  </div>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={() => setOpenForPathname(null)}
                    className="atp-button atp-button-secondary w-full text-sm"
                  >
                    Ingresar
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setOpenForPathname(null)}
                    className="atp-button atp-button-primary w-full text-sm min-[380px]:hidden"
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
