import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ProjectImage } from "@/components/projects/ProjectImage";
import {
  buildSupabaseImageRemotePatterns,
  normalizeRenderableImageSrc,
  PROJECT_PLACEHOLDER_SRC,
} from "@/lib/image-url";

describe("Supabase Storage image configuration and resilient ProjectImage rendering", () => {
  it("builds scoped remotePatterns from NEXT_PUBLIC_SUPABASE_URL plus local Supabase without wildcards", () => {
    const patterns = buildSupabaseImageRemotePatterns(
      "https://juaxbswkapmjsisfjguj.supabase.co"
    );

    expect(patterns).toEqual([
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "54321",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "54321",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "juaxbswkapmjsisfjguj.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ]);

    expect(patterns.every((p) => !p.hostname.includes("*"))).toBe(true);
  });

  it("handles missing or malformed NEXT_PUBLIC_SUPABASE_URL safely", () => {
    expect(buildSupabaseImageRemotePatterns(undefined)).toHaveLength(2);
    expect(buildSupabaseImageRemotePatterns("not-a-url")).toHaveLength(2);
    expect(buildSupabaseImageRemotePatterns("http://127.0.0.1:54321")).toHaveLength(2);
  });

  it("normalizes valid Supabase/local image URLs and rejects invalid or unsafe schemes", () => {
    const supabaseImage =
      "https://juaxbswkapmjsisfjguj.supabase.co/storage/v1/object/public/project-images/u1/p1/logo.webp";

    expect(normalizeRenderableImageSrc(supabaseImage)).toBe(supabaseImage);
    expect(normalizeRenderableImageSrc("/branding/home-hero.optimized.webp")).toBe(
      "/branding/home-hero.optimized.webp"
    );
    expect(normalizeRenderableImageSrc(null)).toBeNull();
    expect(normalizeRenderableImageSrc("   ")).toBeNull();
    expect(normalizeRenderableImageSrc("not-a-valid-url")).toBeNull();
    expect(normalizeRenderableImageSrc("javascript:alert(1)")).toBeNull();
    expect(normalizeRenderableImageSrc("//evil.example/a.png")).toBeNull();
  });

  it("renders a Supabase Storage project image without throwing Next.js Image hostname errors", () => {
    const supabaseImage =
      "https://juaxbswkapmjsisfjguj.supabase.co/storage/v1/object/public/project-images/u1/p1/band.webp";

    const html = renderToStaticMarkup(
      createElement(ProjectImage, {
        src: supabaseImage,
        alt: "Imagen de La Renga",
        fit: "cover",
      })
    );

    expect(html).toContain(supabaseImage);
    expect(html).toContain('alt="Imagen de La Renga"');
  });

  it("falls back to the official project placeholder when src is null or invalid", () => {
    const htmlNull = renderToStaticMarkup(
      createElement(ProjectImage, {
        src: null,
        alt: "Sin foto",
        showEmptyLabel: true,
      })
    );
    const htmlInvalid = renderToStaticMarkup(
      createElement(ProjectImage, {
        src: "invalid-url",
        alt: "URL inválida",
      })
    );

    expect(htmlNull).toContain("project-placeholder.webp");
    expect(htmlNull).toContain("Sin imagen");
    expect(htmlInvalid).toContain("project-placeholder.webp");
    expect(PROJECT_PLACEHOLDER_SRC).toBe("/branding/editorial/project-placeholder.webp");
  });
});
