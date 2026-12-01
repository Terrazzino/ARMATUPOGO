import { describe, expect, it } from "vitest";
import {
  getWorkspaceNavigation,
  normalizeHash,
  resolveActiveWorkspaceItem,
  resolveWorkspaceSectionTitle,
} from "@/lib/workspace-navigation";

describe("workspace navigation resolution", () => {
  it("normalizes empty and prefixed hashes consistently", () => {
    expect(normalizeHash("")).toBe("");
    expect(normalizeHash("#")).toBe("");
    expect(normalizeHash("musician-projects")).toBe("#musician-projects");
    expect(normalizeHash(" #musician-activity ")).toBe("#musician-activity");
  });

  it("resolves active musician destinations across routes and anchors", () => {
    expect(resolveActiveWorkspaceItem("MUSICO", "/dashboard/musician", "")).toBe("panel");
    expect(resolveActiveWorkspaceItem("MUSICO", "/dashboard/musician/projects", "")).toBe(
      "projects"
    );
    expect(resolveActiveWorkspaceItem("MUSICO", "/dashboard/musician/projects/new", "")).toBe(
      "projects"
    );
    expect(resolveActiveWorkspaceItem("MUSICO", "/dashboard/musician", "#musician-activity")).toBe(
      "activity"
    );
    expect(resolveActiveWorkspaceItem("MUSICO", "/dashboard/musician", "#other")).toBe("panel");
    expect(resolveActiveWorkspaceItem("MUSICO", "/events", "")).toBe("discovery");
    expect(resolveActiveWorkspaceItem("MUSICO", "/events/abc-123", "")).toBe("discovery");
    expect(resolveActiveWorkspaceItem("MUSICO", "/projects", "")).toBeNull();
  });

  it("resolves non-redundant header section titles for each musician surface", () => {
    expect(resolveWorkspaceSectionTitle("MUSICO", "/dashboard/musician", "")).toBe("Mi panel");
    expect(resolveWorkspaceSectionTitle("MUSICO", "/dashboard/musician/projects", "")).toBe(
      "Mis proyectos"
    );
    expect(resolveWorkspaceSectionTitle("MUSICO", "/dashboard/musician", "#musician-activity")).toBe(
      "Mi actividad"
    );
    expect(resolveWorkspaceSectionTitle("MUSICO", "/events", "")).toBe("Buscar fechas");
    expect(resolveWorkspaceSectionTitle("MUSICO", "/events/evt-1", "")).toBe("Detalle del recital");
    expect(resolveWorkspaceSectionTitle("MUSICO", "/events", "", "Cartelera")).toBe("Cartelera");
  });

  it("exposes consistent 4-item navigation for musician workspace", () => {
    const items = getWorkspaceNavigation("MUSICO");
    expect(items.map((item) => item.id)).toEqual(["panel", "discovery", "projects", "activity"]);
    expect(items.map((item) => item.href)).toEqual([
      "/dashboard/musician",
      "/events",
      "/dashboard/musician/projects",
      "/dashboard/musician#musician-activity",
    ]);
  });
});
