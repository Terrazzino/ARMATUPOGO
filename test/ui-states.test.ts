import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Loading from "@/app/loading";
import GlobalError from "@/app/error";
import NotFound from "@/app/not-found";
import { DashboardEmptyState } from "@/components/dashboard/DashboardEmptyState";
import { EmptyState } from "@/components/shared/EmptyState";
import { FormFeedback } from "@/components/shared/FormField";
import {
  Skeleton,
  SkeletonCardGrid,
  SkeletonTableRows,
  SkeletonText,
} from "@/components/shared/Skeleton";

describe("Estados globales de Next.js App Router", () => {
  it("app/loading.tsx renderiza región accesible de carga y skeletons con reduced-motion", () => {
    const html = renderToStaticMarkup(createElement(Loading));
    expect(html).toContain('role="status"');
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("motion-reduce:animate-none");
  });

  it("app/error.tsx ofrece recuperación en voseo sin exponer el mensaje técnico del error", () => {
    const sensitiveError = new Error("SELECT * FROM usuarios WHERE secret_token = 'abc'");
    const html = renderToStaticMarkup(
      createElement(GlobalError, { error: sensitiveError, reset: () => {} })
    );
    expect(html).toContain("Algo salió mal");
    expect(html).toContain("Reintentar");
    expect(html).toContain("Volver a la cartelera");
    expect(html).not.toContain("secret_token");
    expect(html).not.toContain("SELECT *");
  });

  it("app/not-found.tsx presenta 404 en identidad Rock Editorial con salidas a cartelera y bandas", () => {
    const html = renderToStaticMarkup(createElement(NotFound));
    expect(html).toContain("Error 404");
    expect(html).toContain("Esta fecha no está en cartelera");
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/projects"');
  });
});

describe("Primitivas de carga y estados vacíos", () => {
  it("Skeleton y sus variantes respetan prefers-reduced-motion y son aria-hidden", () => {
    const html = renderToStaticMarkup(
      createElement(
        "div",
        null,
        createElement(Skeleton, { className: "h-4 w-20" }),
        createElement(SkeletonText, { lines: 2 }),
        createElement(SkeletonCardGrid, { count: 2 }),
        createElement(SkeletonTableRows, { rows: 2 })
      )
    );
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain("motion-reduce:animate-none");
  });

  it("EmptyState y DashboardEmptyState renderizan título, descripción y acción con contraste AA", () => {
    const html = renderToStaticMarkup(
      createElement(EmptyState, {
        title: "No encontramos fechas",
        description: "Probá limpiando los filtros.",
        action: createElement("a", { href: "/" }, "Volver"),
      })
    );
    expect(html).toContain("No encontramos fechas");
    expect(html).toContain("Probá limpiando los filtros.");
    expect(html).toContain("text-muted-foreground");
    expect(html).toContain("Volver");

    const dashHtml = renderToStaticMarkup(
      createElement(DashboardEmptyState, {
        title: "Sin eventos",
        description: "Publicá tu primera fecha.",
      })
    );
    expect(dashHtml).toContain("Sin eventos");
    expect(dashHtml).toContain("Publicá tu primera fecha.");
  });

  it("FormFeedback configura aria-live assertive en errores y polite en estados", () => {
    const errHtml = renderToStaticMarkup(
      createElement(FormFeedback, { variant: "error" }, "Error de prueba")
    );
    const warnHtml = renderToStaticMarkup(
      createElement(FormFeedback, { variant: "warning" }, "Aviso de prueba")
    );
    expect(errHtml).toContain('role="alert"');
    expect(errHtml).toContain('aria-live="assertive"');
    expect(warnHtml).toContain('role="status"');
    expect(warnHtml).toContain('aria-live="polite"');
  });
});
