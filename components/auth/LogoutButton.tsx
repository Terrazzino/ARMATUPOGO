/**
 * Botón de logout
 * Client Component
 */

"use client";

import { useState } from "react";
import { logoutUser } from "@/app/actions/auth";

interface LogoutButtonProps {
  variant?: "public" | "dashboard";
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
          : "atp-button atp-button-ghost whitespace-nowrap text-sm"
      }
    >
      {isLoading ? "Cerrando sesión..." : "Cerrar sesión"}
    </button>
  );
}
