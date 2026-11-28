"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

interface ShareEventButtonProps {
  eventId: string;
  eventTitle: string;
}

export function ShareEventButton({ eventId, eventTitle }: ShareEventButtonProps) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "shared" | "error">("idle");

  async function handleShare() {
    const canonicalUrl = `${window.location.origin}/events/${eventId}`;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${eventTitle} — Arma tu pogo`,
          url: canonicalUrl,
        });
        setFeedback("shared");
        window.setTimeout(() => setFeedback("idle"), 2500);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        // Si Web Share falla por otro motivo, intenta copiar al portapapeles.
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

  const label =
    feedback === "copied"
      ? "Enlace copiado"
      : feedback === "shared"
        ? "Recital compartido"
        : feedback === "error"
          ? "No se pudo copiar"
          : "Compartir recital";

  const isSuccess = feedback === "copied" || feedback === "shared";

  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        onClick={handleShare}
        className="atp-button atp-button-secondary min-h-10 px-3.5 text-xs font-semibold sm:text-sm"
      >
        <AppIcon icon={isSuccess ? Check : Share2} size="sm" />
        <span>{label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {feedback === "copied"
          ? "Enlace del recital copiado al portapapeles."
          : feedback === "shared"
            ? "Recital compartido."
            : feedback === "error"
              ? "No se pudo copiar el enlace del recital."
              : ""}
      </span>
    </div>
  );
}
