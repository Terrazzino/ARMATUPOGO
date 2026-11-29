import type { Prisma } from "@prisma/client";
import type { RolUsuario } from "@/lib/types";
import type { ProyectoMusicalInput } from "@/lib/validations/projects";

/**
 * Determina en servidor si el usuario puede consultar el caché orientativo
 * de un proyecto musical: solo organizadores autenticados o el músico propietario.
 */
export function canViewProjectCache(
  viewer: { id: string; rol: RolUsuario } | null | undefined,
  ownerId: string
): boolean {
  if (!viewer) return false;
  if (viewer.rol === "ORGANIZADOR") return true;
  if (viewer.rol === "MUSICO") return viewer.id === ownerId;
  return false;
}

/**
 * Proyección estrictamente pública para listados y búsqueda de proyectos musicales.
 * Nunca incluye `cacheAproximado`.
 */
export const publicProjectListSelect = {
  id: true,
  nombre: true,
  descripcion: true,
  genero: true,
  ubicacion: true,
  ciudad: true,
  imagenUrl: true,
  spotifyUrl: true,
  youtubeUrl: true,
  instagramUrl: true,
  sitioWebUrl: true,
  enlacesPersonalizados: true,
} satisfies Prisma.ProyectoMusicalSelect;

/**
 * Proyección interna para el directorio autenticado (filtrada server-side por rol y propiedad).
 */
export const operationalProjectListSelect = {
  ...publicProjectListSelect,
  usuarioId: true,
  cacheAproximado: true,
} satisfies Prisma.ProyectoMusicalSelect;

/**
 * Proyección estrictamente pública para el detalle de proyecto musical.
 * Nunca incluye `cacheAproximado`.
 */
export const publicProjectDetailSelect = {
  ...publicProjectListSelect,
  creadoEn: true,
  usuario: {
    select: {
      id: true,
      nombre: true,
      apellido: true,
      fotoPerfilUrl: true,
    },
  },
  valoraciones: {
    orderBy: { creadoEn: "desc" as const },
    select: {
      id: true,
      puntaje: true,
      comentario: true,
      creadoEn: true,
      autor: {
        select: {
          nombre: true,
          apellido: true,
        },
      },
    },
  },
} satisfies Prisma.ProyectoMusicalSelect;

/**
 * Proyección interna con `cacheAproximado` para uso exclusivo en servidor,
 * filtrada mediante `buildProjectDetailForViewer` antes de renderizar.
 */
export const operationalProjectDetailSelect = {
  ...publicProjectDetailSelect,
  cacheAproximado: true,
} satisfies Prisma.ProyectoMusicalSelect;

export function publicProjectWhere(filters?: {
  genre?: string | null;
  city?: string | null;
  search?: string | null;
}): Prisma.ProyectoMusicalWhereInput {
  const where: Prisma.ProyectoMusicalWhereInput = { estaActivo: true };

  if (filters?.genre) {
    where.genero = { contains: filters.genre, mode: "insensitive" };
  }
  if (filters?.city) {
    where.ciudad = { contains: filters.city, mode: "insensitive" };
  }
  if (filters?.search) {
    where.OR = [
      { nombre: { contains: filters.search, mode: "insensitive" } },
      { descripcion: { contains: filters.search, mode: "insensitive" } },
      { genero: { contains: filters.search, mode: "insensitive" } },
    ];
  }

  return where;
}

export function projectCreateData(
  userId: string,
  data: ProyectoMusicalInput
): Prisma.ProyectoMusicalUncheckedCreateInput {
  return {
    usuarioId: userId,
    nombre: data.nombre,
    genero: data.genero,
    descripcion: data.descripcion || null,
    cacheAproximado: data.cacheAproximado ?? null,
    ubicacion: data.ubicacion || null,
    ciudad: data.ciudad || null,
    imagenUrl: data.imagenUrl || null,
    spotifyUrl: data.spotifyUrl || null,
    youtubeUrl: data.youtubeUrl || null,
    instagramUrl: data.instagramUrl || null,
    sitioWebUrl: data.sitioWebUrl || null,
    enlacesPersonalizados: data.enlacesPersonalizados ?? [],
    estaActivo: true,
  };
}

export function projectUpdateData(
  data: Partial<ProyectoMusicalInput>
): Prisma.ProyectoMusicalUpdateInput {
  return {
    ...(data.nombre !== undefined && { nombre: data.nombre }),
    ...(data.genero !== undefined && { genero: data.genero }),
    ...(data.descripcion !== undefined && { descripcion: data.descripcion || null }),
    ...(data.cacheAproximado !== undefined && {
      cacheAproximado: data.cacheAproximado ?? null,
    }),
    ...(data.ubicacion !== undefined && { ubicacion: data.ubicacion || null }),
    ...(data.ciudad !== undefined && { ciudad: data.ciudad || null }),
    ...(data.imagenUrl !== undefined && { imagenUrl: data.imagenUrl || null }),
    ...(data.spotifyUrl !== undefined && { spotifyUrl: data.spotifyUrl || null }),
    ...(data.youtubeUrl !== undefined && { youtubeUrl: data.youtubeUrl || null }),
    ...(data.instagramUrl !== undefined && { instagramUrl: data.instagramUrl || null }),
    ...(data.sitioWebUrl !== undefined && { sitioWebUrl: data.sitioWebUrl || null }),
    ...(data.enlacesPersonalizados !== undefined && {
      enlacesPersonalizados: data.enlacesPersonalizados,
    }),
  };
}
