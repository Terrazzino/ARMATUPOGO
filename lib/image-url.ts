export const PROJECT_PLACEHOLDER_SRC = "/branding/editorial/project-placeholder.webp";

/**
 * Valida si una URL de imagen puede renderizarse de forma segura en el cliente.
 * Acepta rutas locales (`/branding/...`) y URLs `http:` / `https:`.
 * Rechaza cadenas vacías, espacios o esquemas no seguros (`javascript:`, `data:`, etc.).
 */
export function normalizeRenderableImageSrc(src: string | null | undefined): string | null {
  if (!src) return null;
  const trimmed = src.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export interface SafeRemotePattern {
  protocol: "http" | "https";
  hostname: string;
  port?: string;
  pathname: string;
}

/**
 * Construye `images.remotePatterns` acotados a los orígenes autorizados de Supabase Storage
 * (instancia configurada en `NEXT_PUBLIC_SUPABASE_URL` + Supabase Local para desarrollo/CI).
 * Nunca introduce comodines globales de hostname.
 */
export function buildSupabaseImageRemotePatterns(
  supabaseUrl: string | undefined
): SafeRemotePattern[] {
  const patterns: SafeRemotePattern[] = [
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
  ];

  if (!supabaseUrl) return patterns;

  try {
    const parsed = new URL(supabaseUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return patterns;
    }

    const protocol = parsed.protocol === "https:" ? "https" : "http";
    const entry: SafeRemotePattern = {
      protocol,
      hostname: parsed.hostname,
      ...(parsed.port ? { port: parsed.port } : {}),
      pathname: "/storage/v1/object/public/**",
    };

    const alreadyIncluded = patterns.some(
      (existing) =>
        existing.protocol === entry.protocol &&
        existing.hostname === entry.hostname &&
        (existing.port ?? "") === (entry.port ?? "")
    );

    if (!alreadyIncluded) {
      patterns.push(entry);
    }
  } catch {
    // URL inválida en entorno: conserva únicamente los orígenes locales seguros.
  }

  return patterns;
}
