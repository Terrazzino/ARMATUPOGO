export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-sm bg-surface-elevated motion-reduce:animate-none ${className}`.trim()}
    />
  );
}

export interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

export function SkeletonText({ lines = 3, className = "" }: SkeletonTextProps) {
  return (
    <div aria-hidden="true" className={`space-y-2 ${className}`.trim()}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={`h-3.5 ${index === lines - 1 && lines > 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
  );
}

export interface SkeletonCardGridProps {
  count?: number;
  columnsClassName?: string;
  className?: string;
}

export function SkeletonCardGrid({
  count = 3,
  columnsClassName = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  className = "",
}: SkeletonCardGridProps) {
  return (
    <div
      aria-hidden="true"
      className={`grid gap-4 ${columnsClassName} ${className}`.trim()}
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-md border border-border-subtle bg-surface p-4"
        >
          <Skeleton className="aspect-[4/3] w-full rounded-sm" />
          <div className="mt-4 space-y-2.5">
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-6 w-3/4" />
            <SkeletonText lines={2} className="pt-1" />
          </div>
        </div>
      ))}
    </div>
  );
}

export interface SkeletonTableRowsProps {
  rows?: number;
  className?: string;
}

export function SkeletonTableRows({ rows = 4, className = "" }: SkeletonTableRowsProps) {
  return (
    <div
      aria-hidden="true"
      className={`divide-y divide-border-subtle overflow-hidden rounded-md border border-border-subtle bg-surface ${className}`.trim()}
    >
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="grid gap-3 px-4 py-4 sm:grid-cols-[7rem_1.2fr_1fr_7rem]"
        >
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-8 w-24" />
        </div>
      ))}
    </div>
  );
}
