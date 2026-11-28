import Link from "next/link";
import Image from "next/image";
import { getAuthenticatedUserForRender as getCurrentUser } from "@/lib/auth-render";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { DashboardNavigation } from "@/components/shared/DashboardNavigation";
import {
  MobilePublicMenu,
  PublicNavigationLinks,
} from "@/components/shared/PublicNavigation";
import { NotificationBell } from "@/components/notifications/NotificationBell";

interface NavbarProps {
  variant?: "public" | "dashboard";
}

export async function Navbar({ variant = "public" }: NavbarProps) {
  const user = await getCurrentUser();
  const showDashboardNavigation = variant === "dashboard" && Boolean(user);
  const dashboardHref =
    user?.rol === "MUSICO" ? "/dashboard/musician" : "/dashboard/organizer";
  const containerClass = showDashboardNavigation
    ? "atp-container"
    : "atp-editorial-container";

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle bg-canvas text-foreground">
      <div
        className={`${containerClass} flex min-h-[4.25rem] items-center justify-between gap-3 sm:min-h-[4.75rem] sm:gap-6`}
      >
        {/* Brand identity */}
        <Link
          href="/"
          aria-label="Arma tu pogo - Inicio"
          className="inline-flex min-h-11 shrink-0 items-center gap-3 text-foreground transition-colors hover:text-signal-red sm:gap-3.5"
        >
          <Image
            src="/branding/arma-tu-pogo-logo.optimized.webp"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            loading="eager"
          />
          <span aria-hidden="true" className="h-6 w-px bg-border-subtle sm:h-7" />
          <span
            aria-hidden="true"
            className="font-display text-[1.55rem] leading-none tracking-[0.045em] uppercase sm:text-[1.95rem]"
          >
            ARMA TU POGO
          </span>
        </Link>

        {/* Center public navigation */}
        {!showDashboardNavigation && <PublicNavigationLinks />}

        {/* Right controls */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {user ? (
            <>
              <NotificationBell />
              {showDashboardNavigation ? (
                <DashboardNavigation role={user.rol} />
              ) : (
                <>
                  <div className="hidden items-center gap-2.5 lg:flex">
                    <Link
                      href={dashboardHref}
                      className="atp-button atp-button-primary min-h-11 whitespace-nowrap px-5 text-[0.9375rem]"
                    >
                      Mi Panel ({user.rol === "MUSICO" ? "Músico" : "Organizador"})
                    </Link>
                    <LogoutButton variant="public" />
                  </div>
                  <MobilePublicMenu user={{ rol: user.rol }} dashboardHref={dashboardHref} />
                </>
              )}
            </>
          ) : (
            <>
              <div className="hidden items-center gap-3 lg:flex">
                <Link
                  href="/auth/login"
                  className="atp-button atp-button-ghost min-h-11 px-4 text-[0.9375rem] text-foreground"
                >
                  Ingresar
                </Link>
                <Link
                  href="/auth/register"
                  className="atp-button atp-button-primary min-h-11 px-6 text-[0.9375rem]"
                >
                  Registrarse
                </Link>
              </div>
              <div className="flex items-center gap-2 lg:hidden">
                <Link
                  href="/auth/register"
                  className="atp-button atp-button-primary hidden min-h-11 px-4 text-sm min-[380px]:inline-flex"
                >
                  Registrarse
                </Link>
                <MobilePublicMenu user={null} dashboardHref={dashboardHref} />
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
