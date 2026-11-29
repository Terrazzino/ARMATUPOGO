"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

interface ShareButtonProps {
  path: string;
  title: string;
  label: string;
  copiedLabel?: string;
  sharedLabel?: string;
  errorLabel?: string;
  srCopiedMessage?: string;
  srSharedMessage?: string;
  srErrorMessage?: string;
}

export function ShareButton({
  path,
  title,
  label,
  copiedLabel = "Enlace copiado",
  sharedLabel = "Compartido",
  errorLabel = "No se pudo copiar",
  srCopiedMessage = "Enlace copiado al portapapeles.",
  srSharedMessage = "Enlace compartido.",
  srErrorMessage = "No se pudo copiar el enlace.",
}: ShareButtonProps) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "shared" | "error">("idle");

  async function handleShare() {
    const canonicalPath = path.startsWith("/") ? path : `/${path}`;
    const canonicalUrl = `${window.location.origin}${canonicalPath}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          url: canonicalUrl,
        });
        setFeedback("shared");
        window.setTimeout(() => setFeedback("idle"), 2500);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(canonicalUrl);
      } else {
        const input = document.createElement("input");
        input.value = canonicalUrl;
        input.setAttribute("readonly", "");
        input.style.position = "absolute";
        input.style.left = "-9999px";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setFeedback("copied");
      window.setTimeout(() => setFeedback("idle"), 2500);
    } catch {
      setFeedback("error");
      window.setTimeout(() => setFeedback("idle"), 3000);
    }
  }

  const buttonText =
    feedback === "copied"
      ? copiedLabel
      : feedback === "shared"
        ? sharedLabel
        : feedback === "error"
          ? errorLabel
          : label;

  const isSuccess = feedback === "copied" || feedback === "shared";

  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        onClick={handleShare}
        className="atp-button atp-button-secondary min-h-10 px-3.5 text-xs font-semibold sm:text-sm"
      >
        <AppIcon icon={isSuccess ? Check : Share2} size="sm" />
        <span>{buttonText}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {feedback === "copied"
          ? srCopiedMessage
          : feedback === "shared"
            ? srSharedMessage
            : feedback === "error"
              ? srErrorMessage
              : ""}
      </span>
    </div>
  );
}
