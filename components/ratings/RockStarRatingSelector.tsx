"use client";

import { useRef, useState } from "react";
import { RockStarIcon } from "@/components/ratings/RockStarRating";
import {
  getRatingLabel,
  getVisibleRatingValue,
} from "@/lib/rating-presentation";

interface RockStarRatingSelectorProps {
  value: number | null;
  onChange: (value: number) => void;
  labelledBy: string;
  disabled?: boolean;
}

export function RockStarRatingSelector({
  value,
  onChange,
  labelledBy,
  disabled = false,
}: RockStarRatingSelectorProps) {
  const [preview, setPreview] = useState<number | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const visibleValue = disabled ? (value ?? 0) : getVisibleRatingValue(value, preview);
  const activeRating = visibleValue > 0 ? visibleValue : null;
  const activeLabel = getRatingLabel(activeRating);

  function focusAndSelect(nextRating: number) {
    if (disabled) return;
    const clamped = Math.max(1, Math.min(5, nextRating));
    onChange(clamped);
    setPreview(clamped);
    buttonRefs.current[clamped - 1]?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, rating: number) {
    if (disabled) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      focusAndSelect(rating < 5 ? rating + 1 : 5);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      focusAndSelect(rating > 1 ? rating - 1 : 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusAndSelect(1);
    } else if (e.key === "End") {
      e.preventDefault();
      focusAndSelect(5);
    }
  }

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-labelledby={labelledBy}
        onMouseLeave={() => setPreview(null)}
      >
        {[1, 2, 3, 4, 5].map((rating) => {
          const isActive = rating <= visibleValue;
          const isSelected = rating === value;
          const label = getRatingLabel(rating);

          return (
            <button
              ref={(el) => {
                buttonRefs.current[rating - 1] = el;
              }}
              type="button"
              key={rating}
              disabled={disabled}
              onClick={() => onChange(rating)}
              onMouseEnter={() => {
                if (!disabled) setPreview(rating);
              }}
              onFocus={() => {
                if (!disabled) setPreview(rating);
              }}
              onBlur={() => setPreview(null)}
              onKeyDown={(e) => handleKeyDown(e, rating)}
              aria-label={`Calificar con ${rating} de 5 (${label})`}
              aria-pressed={isSelected}
              data-selected={isSelected ? "true" : "false"}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border transition-[transform,border-color,background-color,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transform-none motion-reduce:transition-none ${
                disabled
                  ? "cursor-not-allowed border-transparent opacity-50"
                  : isSelected
                    ? "scale-105 border-border-control bg-surface-elevated"
                    : isActive
                      ? "scale-[1.03] border-transparent hover:bg-surface-hover/70"
                      : "border-transparent hover:border-border-subtle hover:bg-surface-hover/50"
              }`}
            >
              <RockStarIcon size={34} fillRatio={isActive ? 1 : 0} className="pointer-events-none" />
            </button>
          );
        })}
      </div>

      <p className="mt-2.5 text-xs font-semibold text-muted-foreground" aria-live="polite">
        {activeRating === null ? (
          "Sin puntuación seleccionada"
        ) : (
          <>
            <span className="atp-mono text-foreground">{activeRating} de 5</span>
            {activeLabel ? ` — ${activeLabel}` : ""}
            {value === activeRating ? " (seleccionado)" : ""}
          </>
        )}
      </p>
    </div>
  );
}
