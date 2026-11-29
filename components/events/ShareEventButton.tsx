"use client";

import { ShareButton } from "@/components/shared/ShareButton";

interface ShareEventButtonProps {
  eventId: string;
  eventTitle: string;
}

export function ShareEventButton({ eventId, eventTitle }: ShareEventButtonProps) {
  return (
    <ShareButton
      path={`/events/${eventId}`}
      title={`${eventTitle} — Arma tu pogo`}
      label="Compartir recital"
      sharedLabel="Recital compartido"
      srCopiedMessage="Enlace del recital copiado al portapapeles."
      srSharedMessage="Recital compartido."
      srErrorMessage="No se pudo copiar el enlace del recital."
    />
  );
}
