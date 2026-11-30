/**
 * Botón de logout
 * Client Component
 */

"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { logoutUser } from "@/app/actions/auth";
import { AppIcon } from "@/components/shared/Icon";

interface LogoutButtonProps {
  variant?: "public" | "dashboard" | "workspace" | "workspace-menu";
}

export function LogoutButton({ variant = "public" }: LogoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setIsLoading(true);
    await logoutUser();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isLoading}
      aria-busy={isLoading}
      className={
        variant === "dashboard"
          ? "atp-button atp-button-ghost min-h-9 whitespace-nowrap px-2.5 text-xs sm:px-3 sm:text-sm"
          : variant === "workspace"
            ? "mt-3 flex min-h-11 w-full items-center gap-2.5 rounded-sm px-2.5 text-sm font-medium text-[#C5C1BA] transition-colors hover:bg-surface-hover/80 hover:text-foreground focus-visible:ring-2 focus-visible:ring-focus-ring"
            : variant === "workspace-menu"
              ? "mt-2 flex min-h-11 w-full items-center gap-2.5 rounded-sm px-2 text-sm font-medium text-[#C5C1BA] transition-colors hover:bg-surface-hover/80 hover:text-foreground focus-visible:ring-2 focus-visible:ring-focus-ring"
              : "atp-button atp-button-ghost whitespace-nowrap text-sm"
      }
    >
      {(variant === "workspace" || variant === "workspace-menu") && (
        <AppIcon icon={LogOut} size="sm" />
      )}
      {isLoading ? "Cerrando sesión..." : "Cerrar sesión"}
    </button>
  );
}
