import Image from "next/image";

const rockHandImage = "/branding/valoracion-256.webp";

interface RockHandIconProps {
  size?: number;
  className?: string;
  decorative?: boolean;
}

/**
 * Ilustración serigráfica de marca (mano rockera).
 * Reservada para estados vacíos y mensajes de confirmación; las puntuaciones usan `RockStarRating`.
 */
export function RockHandIcon({
  size = 24,
  className = "",
  decorative = true,
}: RockHandIconProps) {
  return (
    <Image
      src={rockHandImage}
      alt={decorative ? "" : "Mano rockera"}
      aria-hidden={decorative || undefined}
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}
