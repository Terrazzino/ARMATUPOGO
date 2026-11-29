import { Skeleton, SkeletonCardGrid } from "@/components/shared/Skeleton";

export default function Loading() {
  return (
    <div className="atp-page flex min-h-screen flex-col">
      <div
        aria-hidden="true"
        className="border-b border-border-subtle bg-canvas"
      >
        <div className="atp-container flex min-h-16 items-center justify-between gap-4">
          <Skeleton className="h-8 w-40" />
          <div className="flex items-center gap-3">
            <Skeleton className="hidden h-5 w-24 sm:block" />
            <Skeleton className="h-10 w-28" />
          </div>
        </div>
      </div>

      <main
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="atp-container flex-1 py-8 sm:py-10"
      >
        <span className="sr-only">Cargando contenido de Arma tu pogo...</span>

        <div aria-hidden="true" className="border-b border-border-subtle pb-6">
          <Skeleton className="h-3 w-36" />
          <Skeleton className="mt-3 h-10 w-72 max-w-full sm:h-12 sm:w-96" />
          <Skeleton className="mt-3 h-4 w-full max-w-xl" />
        </div>

        <SkeletonCardGrid count={3} className="mt-8" />
      </main>
    </div>
  );
}
