import type { ReactNode } from "react";

export interface EmptyStateProps {
  title: string;
  description?: string;
  visual?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
}

export function EmptyState({
  title,
  description,
  visual,
  action,
  compact = false,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`atp-empty-state mx-auto max-w-lg ${compact ? "py-8" : ""} ${className}`.trim()}
    >
      {visual && (
        <div className="mb-3 flex justify-center" aria-hidden="true">
          {visual}
        </div>
      )}
      <h3 className="atp-heading text-xl sm:text-2xl">{title}</h3>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
