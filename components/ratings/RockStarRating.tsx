import { useId } from "react";
import {
  formatRatingScoreEsAr,
  getStarFillRatio,
} from "@/lib/rating-presentation";

export const ROCK_STAR_PATH =
  "M 48 6 L 58.9 35 L 89.8 36.4 L 65.6 55.7 L 73.9 85.6 L 48 68.5 L 22.1 85.6 L 30.4 55.7 L 6.2 36.4 L 37.1 35 Z";

export const ROCK_BOLT_PATH =
  "M 57 35 L 40 53 L 48.5 53 L 41 68 L 58.5 49.5 L 50 49.5 Z";

interface RockStarIconProps {
  size?: number;
  /** Fracción de relleno entre 0 (inactiva) y 1 (activa). Admite valores decimales. */
  fillRatio?: number;
  className?: string;
  decorative?: boolean;
}

export function RockStarIcon({
  size = 24,
  fillRatio = 1,
  className = "",
  decorative = true,
}: RockStarIconProps) {
  const clipId = useId();
  const clamped = Math.max(0, Math.min(1, fillRatio));
  const isPartial = clamped > 0 && clamped < 1;
  const isFull = clamped >= 1;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Estrella Rock Star"}
      className={`${decorative ? "pointer-events-none " : ""}shrink-0 ${className}`.trim()}
    >
      {isPartial && (
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width={Math.round(clamped * 1000) / 10} height="100" />
          </clipPath>
        </defs>
      )}

      {/* Base inactiva: contorno neutro visible sin relleno protagonista */}
      {!isFull && (
        <path
          d={ROCK_STAR_PATH}
          fill="rgba(244, 239, 230, 0.04)"
          stroke="var(--color-border-control, #7D7A74)"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
      )}

      {/* Capa activa (completa o recortada proporcionalmente para decimales) */}
      {(isFull || isPartial) && (
        <g clipPath={isPartial ? `url(#${clipId})` : undefined}>
          <g transform="translate(4.5 3.5)">
            <path
              d={ROCK_STAR_PATH}
              fill="var(--color-brand-red, #ED1C24)"
              stroke="var(--color-brand-red, #ED1C24)"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </g>
          <path
            d={ROCK_STAR_PATH}
            fill="var(--color-foreground, #F4EFE6)"
            stroke="var(--color-canvas, #0D0D0C)"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path d={ROCK_BOLT_PATH} fill="var(--color-canvas, #0D0D0C)" />
        </g>
      )}
    </svg>
  );
}

interface RockStarRatingProps {
  /** Promedio o puntaje (1..5, admite decimales). `null` cuando no existen valoraciones. */
  score: number | null;
  total?: number;
  size?: number;
  /** `compact`: 1 estrella + valor numérico. `scale`: 5 estrellas con soporte decimal. */
  variant?: "compact" | "scale";
  showValue?: boolean;
  showOutOfFive?: boolean;
  showTotal?: boolean;
  emptyLabel?: string;
  className?: string;
}

export function RockStarRating({
  score,
  total,
  size = 24,
  variant = "scale",
  showValue = false,
  showOutOfFive = false,
  showTotal = false,
  emptyLabel = "Sin valoraciones",
  className = "",
}: RockStarRatingProps) {
  const hasRatings = score !== null && score > 0 && (total === undefined || total > 0);
  const formattedScore = hasRatings ? formatRatingScoreEsAr(score) : null;
  const totalText =
    total !== undefined ? `${total} ${total === 1 ? "valoración" : "valoraciones"}` : null;

  const accessibleLabel = hasRatings
    ? `Calificación: ${formattedScore} de 5${totalText ? `, ${totalText}` : ""}`
    : emptyLabel;

  if (!hasRatings) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-subtle-foreground ${className}`.trim()}
        aria-label={accessibleLabel}
      >
        <RockStarIcon size={size} fillRatio={0} />
        {showValue && <span className="text-xs font-medium">{emptyLabel}</span>}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`.trim()}
      aria-label={accessibleLabel}
    >
      {variant === "compact" ? (
        <RockStarIcon size={size} fillRatio={1} />
      ) : (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((position) => (
            <RockStarIcon
              key={position}
              size={size}
              fillRatio={getStarFillRatio(score, position)}
            />
          ))}
        </span>
      )}

      {showValue && (
        <span className="atp-mono font-bold text-foreground">
          {formattedScore}
          {showOutOfFive && (
            <span className="ml-0.5 font-medium text-muted-foreground">/ 5</span>
          )}
        </span>
      )}

      {showTotal && totalText && (
        <span className="text-xs font-normal text-muted-foreground">({totalText})</span>
      )}
    </span>
  );
}
