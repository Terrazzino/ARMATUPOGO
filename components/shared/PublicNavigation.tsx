"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Guitar, Menu, X } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";
import { LogoutButton } from "@/components/auth/LogoutButton";
import type { RolUsuario } from "@/lib/types";

const PUBLIC_NAV_ITEMS = [
  {
    href: "/events",
    label: "Cartelera",
    icon: CalendarDays,
    match: (p: string) => p === "/" || p === "/events" || p.startsWith("/events/"),
  },
  {
    href: "/projects",
    label: "Bandas y proyectos",
    icon: Guitar,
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const isOpen = openForPathname === pathname;

  function closeMenu({ restoreFocus = false } = {}) {
    setOpenForPathname(null);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenForPathname(null);
        requestAnimationFrame(() => triggerRef.current?.focus());
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpenForPathname((prev) => (prev === pathname ? null : pathname))}
        aria-expanded={isOpen}
        aria-controls="mobile-public-nav"
        aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-foreground/90 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-6 w-6 stroke-[1.9]" />
        ) : (
          <Menu aria-hidden="true" className="h-6 w-6 stroke-[1.9]" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => closeMenu({ restoreFocus: true })}
            className="fixed inset-0 top-[3.5rem] z-30 bg-canvas/70 sm:top-[4rem]"
          />

          <div
            id="mobile-public-nav"
            className="fixed inset-x-0 top-[3.5rem] z-40 border-b border-border-subtle/80 bg-canvas sm:top-[4rem]"
          >
            <nav
              aria-label="Menú móvil"
              className="atp-editorial-container flex flex-col py-4"
            >
              <div className="flex flex-col divide-y divide-border-subtle/40">
                {PUBLIC_NAV_ITEMS.map((item, index) => {
                  const isActive = item.match(pathname);
                  return (
                    <Link
                      key={item.href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => closeMenu()}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-12 items-center gap-3 px-3 text-[0.9375rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                        isActive
                          ? "border-l-2 border-l-brand-red bg-surface/80 font-semibold text-foreground"
                          : "font-medium text-muted-foreground hover:bg-surface/50 hover:text-foreground"
                      }`}
                    >
                      <AppIcon
                        icon={item.icon}
                        size="sm"
                        className={isActive ? "text-signal-red" : "text-subtle-foreground"}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-border-subtle/70 pt-4">
                {user ? (
                  <>
                    <Link
                      href={dashboardHref}
                      onClick={() => closeMenu()}
                      className="atp-button atp-button-primary min-h-11 w-full text-sm"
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
                      href="/auth/register"
                      onClick={() => closeMenu()}
                      className="atp-button atp-button-primary min-h-12 w-full text-[0.9375rem] font-bold"
                    >
                      <span>Sumate al pogo</span>
                      <AppIcon icon={ArrowRight} size="sm" />
                    </Link>
                    <Link
                      href="/auth/login"
                      onClick={() => closeMenu()}
                      className="atp-button atp-button-secondary min-h-11 w-full text-sm min-[360px]:hidden"
                    >
                      Ingresar
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
