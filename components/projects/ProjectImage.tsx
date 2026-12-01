"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  normalizeRenderableImageSrc,
  PROJECT_PLACEHOLDER_SRC,
} from "@/lib/image-url";

interface ProjectImageProps {
  src?: string | null;
  alt: string;
  fit?: "contain" | "cover";
  prioritize?: boolean;
  showEmptyLabel?: boolean;
  sizes?: string;
  className?: string;
  placeholderClassName?: string;
}

/**
 * Imagen resiliente para proyectos musicales.
 * - Usa el placeholder oficial (`project-placeholder.webp`) ante ausencia, URL inválida o error de carga.
 * - Renderiza imágenes remotas con `<img>` para evitar que un host externo o no registrado derribe la vista.
 */
export function ProjectImage({
  src,
  alt,
  fit = "contain",
  prioritize = false,
  showEmptyLabel = false,
  sizes = "(max-width: 639px) 32vw, (max-width: 1023px) 50vw, 25vw",
  className = "",
  placeholderClassName = "",
}: ProjectImageProps) {
  const safeSrc = normalizeRenderableImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const activeSrc = safeSrc && safeSrc !== failedSrc ? safeSrc : null;

  useEffect(() => {
    const el = imgRef.current;
    if (activeSrc && el && el.complete && el.naturalWidth === 0) {
      setFailedSrc(activeSrc);
    }
  }, [activeSrc]);

  if (activeSrc) {
    if (fit === "cover") {
      return (
        // Las imágenes de proyectos pueden provenir de Supabase Storage o hosts externos.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          loading={prioritize ? "eager" : "lazy"}
          fetchPriority={prioritize ? "high" : "auto"}
          decoding={prioritize ? "sync" : "async"}
          onError={() => setFailedSrc(activeSrc)}
          className={`h-full w-full object-cover ${className}`.trim()}
        />
      );
    }

    return (
      <div className="flex h-full w-full items-center justify-center bg-[#0E0E0D] p-2">
        {/* Las imágenes de proyectos pueden provenir de Supabase Storage o hosts externos. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={activeSrc}
          alt={alt}
          loading={prioritize ? "eager" : "lazy"}
          fetchPriority={prioritize ? "high" : "auto"}
          decoding={prioritize ? "sync" : "async"}
          onError={() => setFailedSrc(activeSrc)}
          className={`max-h-full max-w-full object-contain ${className}`.trim()}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[#0E0E0D]"
    >
      <Image
        src={PROJECT_PLACEHOLDER_SRC}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover ${placeholderClassName}`.trim()}
      />
      {showEmptyLabel && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/55 to-transparent px-2 pt-7 pb-2 sm:pt-10 sm:pb-2.5">
          <span className="atp-mono text-[0.6rem] font-medium tracking-[0.12em] text-foreground/80 uppercase sm:text-[0.6875rem]">
            Sin imagen
          </span>
        </div>
      )}
    </div>
  );
}
