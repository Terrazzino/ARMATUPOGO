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

  const headerHeightClass = showDashboardNavigation
    ? "min-h-[4.25rem] sm:min-h-[4.75rem]"
    : "min-h-[3.5rem] sm:min-h-[4rem] lg:min-h-[4.75rem]";

  return (
    <header className="sticky top-0 z-30 border-b border-border-subtle/80 bg-canvas text-foreground lg:border-border-subtle">
      <div
        className={`${containerClass} flex ${headerHeightClass} items-center justify-between gap-2 sm:gap-4 lg:gap-6`}
      >
        {/* Brand identity */}
        <Link
          href="/"
          aria-label="Arma tu pogo - Inicio"
          className={`inline-flex min-h-11 shrink-0 items-center text-foreground transition-opacity hover:opacity-90 lg:transition-colors lg:hover:text-signal-red lg:hover:opacity-100 ${
            showDashboardNavigation
              ? "gap-3 sm:gap-3.5"
              : "gap-2 sm:gap-2.5 lg:gap-3.5"
          }`}
        >
          <Image
            src="/branding/arma-tu-pogo-logo.optimized.webp"
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className={
              showDashboardNavigation
                ? "h-10 w-10 object-contain sm:h-12 sm:w-12"
                : "h-9 w-9 object-contain sm:h-10 sm:w-10 lg:h-12 lg:w-12"
            }
            loading="eager"
          />
          <span
            aria-hidden="true"
            className={
              showDashboardNavigation
                ? "h-6 w-px bg-border-subtle sm:h-7"
                : "h-5 w-px bg-foreground/30 sm:h-6 lg:h-7 lg:bg-border-subtle"
            }
          />
          <span
            aria-hidden="true"
            className={
              showDashboardNavigation
                ? "font-display text-[1.55rem] leading-none tracking-[0.045em] uppercase sm:text-[1.95rem]"
                : "font-display text-[1.25rem] leading-none tracking-[0.04em] uppercase sm:text-[1.45rem] lg:text-[1.95rem] lg:tracking-[0.045em]"
            }
          >
            ARMA TU POGO
          </span>
        </Link>

        {/* Center public navigation */}
        {!showDashboardNavigation && <PublicNavigationLinks />}

        {/* Right controls */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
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
              <div className="flex items-center gap-1 lg:hidden">
                <Link
                  href="/auth/login"
                  className="hidden min-h-11 items-center rounded-sm px-2.5 text-sm font-medium text-foreground/90 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring min-[360px]:inline-flex"
                >
                  Ingresar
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
