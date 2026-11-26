import type { LucideIcon } from "lucide-react";

/**
 * Convención iconográfica oficial de Arma tu pogo (DESIGN.md).
 * - sm (16px): inline y botones
 * - md (20px): inputs y navegación
 * - lg (24px): franja de pilares y destaques editoriales
 */
export const ICON_SIZES = {
  sm: 16,
  md: 20,
  lg: 24,
} as const;

export const ICON_STROKE_WIDTH = 1.75;

export type IconSize = keyof typeof ICON_SIZES;

export interface AppIconProps {
  icon: LucideIcon;
  size?: IconSize;
  /**
   * Omitir cuando el ícono acompaña texto visible (se marca aria-hidden="true").
   * Proveer texto descriptivo cuando el ícono comunica significado por sí solo.
   */
  label?: string;
  strokeWidth?: number;
  className?: string;
}

export function AppIcon({
  icon: IconComponent,
  size = "md",
  label,
  strokeWidth = ICON_STROKE_WIDTH,
  className,
}: AppIconProps) {
  const isDecorative = !label;

  return (
    <IconComponent
      size={ICON_SIZES[size]}
      strokeWidth={strokeWidth}
      aria-hidden={isDecorative ? true : undefined}
      aria-label={isDecorative ? undefined : label}
      role={isDecorative ? undefined : "img"}
      focusable="false"
      className={className ? `shrink-0 ${className}` : "shrink-0"}
    />
  );
}
