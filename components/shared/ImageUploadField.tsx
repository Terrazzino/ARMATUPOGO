"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw, Trash2, Upload, X } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

type Props = {
  label: string;
  helpText: string;
  accept: string;
  maxBytes: number;
  maxSizeLabel?: string;
  currentImageUrl?: string | null;
  placeholderSrc?: string;
  previewAlt: string;
  selectedFile: File | null;
  removed: boolean;
  disabled?: boolean;
  previewClassName?: string;
  hideLegend?: boolean;
  onSelect: (file: File) => void;
  onClearSelection: () => void;
  onRemove: () => void;
  onRestore: () => void;
};

export function ImageUploadField({
  label,
  helpText,
  accept,
  maxBytes,
  maxSizeLabel = "5 MiB",
  currentImageUrl,
  placeholderSrc,
  previewAlt,
  selectedFile,
  removed,
  disabled,
  previewClassName = "aspect-square h-28 w-28 sm:h-32 sm:w-32",
  hideLegend = false,
  onSelect,
  onClearSelection,
  onRemove,
  onRestore,
}: Props) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [clientError, setClientError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  const visibleUrl = previewUrl ?? (!removed ? currentImageUrl : null);

  function selectFile(file: File | undefined) {
    setClientError(null);
    if (!file) return;
    if (!accept.split(",").includes(file.type)) {
      setClientError("Elegí un archivo JPG, PNG o WebP válido.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    if (file.size > maxBytes) {
      setClientError(`La imagen no puede superar los ${maxSizeLabel}.`);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    const nextPreviewUrl = URL.createObjectURL(file);
    previewUrlRef.current = nextPreviewUrl;
    setPreviewUrl(nextPreviewUrl);
    onSelect(file);
  }

  function clearSelection() {
    setClientError(null);
    if (inputRef.current) inputRef.current.value = "";
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
    setPreviewUrl(null);
    onClearSelection();
  }

  return (
    <fieldset className={hideLegend ? "space-y-3" : "space-y-3 border-t border-border-subtle pt-4"}>
      {hideLegend ? (
        <legend className="sr-only">{label}</legend>
      ) : (
        <legend className="atp-label">{label}</legend>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className={`relative grid shrink-0 place-items-center overflow-hidden rounded-sm border border-border-subtle bg-[#0E0E0D] ${previewClassName}`}
        >
          {visibleUrl ? (
            // La vista previa puede ser una URL blob local o una URL pública ya guardada.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={visibleUrl} alt={previewAlt} className="h-full w-full object-contain p-1" />
          ) : placeholderSrc ? (
            <div aria-hidden="true" className="relative h-full w-full overflow-hidden">
              <Image
                src={placeholderSrc}
                alt=""
                fill
                sizes="128px"
                className="object-cover opacity-80"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/55 to-transparent px-2 pt-6 pb-1.5">
                <span className="atp-mono text-[0.625rem] font-medium tracking-[0.1em] text-foreground/80 uppercase">
                  Sin imagen
                </span>
              </div>
            </div>
          ) : (
            <span className="px-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-subtle-foreground">
              Sin imagen
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative inline-flex">
              <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept={accept}
                disabled={disabled}
                onChange={(event) => selectFile(event.target.files?.[0])}
                aria-describedby={`${inputId}-help${clientError ? ` ${inputId}-error` : ""}`}
                className="peer sr-only"
              />
              <label
                htmlFor={inputId}
                className={`atp-button atp-button-secondary min-h-10 cursor-pointer px-3.5 text-xs font-semibold sm:text-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring ${
                  disabled ? "pointer-events-none cursor-not-allowed opacity-60" : ""
                }`}
              >
                <AppIcon icon={Upload} size="sm" />
                <span>{visibleUrl ? "Reemplazar imagen" : "Seleccionar imagen"}</span>
              </label>
            </div>

            {selectedFile && (
              <button
                type="button"
                onClick={clearSelection}
                disabled={disabled}
                className="atp-button atp-button-ghost min-h-10 px-3 text-xs"
              >
                <AppIcon icon={X} size="sm" />
                <span>Cancelar selección</span>
              </button>
            )}

            {!selectedFile && currentImageUrl && !removed && (
              <button
                type="button"
                onClick={onRemove}
                disabled={disabled}
                className="atp-button atp-button-ghost min-h-10 px-3 text-xs text-danger-text hover:text-danger-text"
              >
                <AppIcon icon={Trash2} size="sm" />
                <span>Quitar imagen</span>
              </button>
            )}

            {removed && (
              <button
                type="button"
                onClick={onRestore}
                disabled={disabled}
                className="atp-button atp-button-ghost min-h-10 px-3 text-xs"
              >
                <AppIcon icon={RotateCcw} size="sm" />
                <span>Conservar imagen actual</span>
              </button>
            )}
          </div>

          {selectedFile && (
            <p className="atp-mono truncate text-xs text-foreground">
              Archivo seleccionado: {selectedFile.name}
            </p>
          )}

          {removed && !selectedFile && (
            <p className="text-xs text-warning-text">
              La imagen actual se quitará al guardar los cambios.
            </p>
          )}

          <p id={`${inputId}-help`} className="text-xs leading-relaxed text-subtle-foreground">
            {helpText}
          </p>

          {clientError && (
            <p id={`${inputId}-error`} role="alert" className="text-xs font-medium text-danger-text">
              {clientError}
            </p>
          )}
        </div>
      </div>
    </fieldset>
  );
}
