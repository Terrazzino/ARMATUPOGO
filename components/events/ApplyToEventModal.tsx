"use client";

import { useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { applyToEvent } from "@/app/actions/contracts";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { Modal } from "@/components/shared/Modal";
import {
  musicianOpportunityLabels,
  type MusicianOpportunityState,
} from "@/lib/musician-event-board";

export interface ProjectOption {
  id: string;
  nombre: string;
  state: MusicianOpportunityState;
}

export interface ApplyToEventModalProps {
  eventId: string;
  eventTitle: string;
  projects: ProjectOption[];
  disabledReason?: string;
  initiallyOpen?: boolean;
}

export function ApplyToEventModal({
  eventId,
  eventTitle,
  projects,
  disabledReason,
  initiallyOpen = false,
}: ApplyToEventModalProps) {
  const router = useRouter();
  const titleId = useId();
  const availableProjects = projects.filter((project) => project.state === "DISPONIBLE");
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selectedProjectId, setSelectedProjectId] = useState(availableProjects[0]?.id ?? "");
  const [offerAmount, setOfferAmount] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<{ error: boolean; message: string } | null>(null);
  const [isPending, startTransition] = useTransition();
  const unavailableReason = disabledReason
    ?? (projects.length === 0
      ? "Necesitás registrar un proyecto musical activo antes de postularte."
      : availableProjects.length === 0
        ? "Todos tus proyectos activos ya tienen una relación con este evento."
        : undefined);
  const hasSuccess = Boolean(feedback && !feedback.error);
  const hasUnsavedChanges = !hasSuccess && Boolean(offerAmount.trim() || message.trim());

  function closeModal() {
    if (isPending) return;
    setIsOpen(false);
    setFeedback(null);
  }

  function openModal() {
    setSelectedProjectId(availableProjects[0]?.id ?? "");
    setOfferAmount("");
    setMessage("");
    setFeedback(null);
    setIsOpen(true);
  }

  function submitPostulation() {
    if (!selectedProjectId) return;
    setFeedback(null);

    const parsedAmount = offerAmount.trim() === "" ? undefined : Number(offerAmount);
    if (parsedAmount !== undefined && (!Number.isFinite(parsedAmount) || parsedAmount < 0)) {
      setFeedback({ error: true, message: "Ingresá un caché pretendido válido." });
      return;
    }

    startTransition(async () => {
      const result = await applyToEvent(
        eventId,
        selectedProjectId,
        parsedAmount,
        message
      );

      if (result.error) {
        setFeedback({
          error: true,
          message: result.message ?? "No se pudo enviar la postulación.",
        });
        return;
      }

      setFeedback({ error: false, message: "Postulación enviada correctamente." });
      router.refresh();
    });
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        disabled={Boolean(unavailableReason)}
        className="atp-button atp-button-primary w-full px-3 text-xs uppercase tracking-[0.08em]"
      >
        Postular mi banda
      </button>
      {unavailableReason && (
        <p className="mt-2 text-xs leading-relaxed text-subtle-foreground">{unavailableReason}</p>
      )}

      <Modal
        open={isOpen}
        onClose={closeModal}
        eyebrow="Confirmar envío"
        title={`Postular a ${eventTitle}`}
        closeLabel="Cerrar postulación"
        busy={isPending}
        dirty={hasUnsavedChanges}
        returnFocusRef={triggerRef}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal} disabled={isPending}>
              {hasSuccess ? "Cerrar" : "Volver"}
            </Button>
            {!hasSuccess && (
              <Button
                variant="primary"
                onClick={submitPostulation}
                loading={isPending}
                loadingText="Enviando..."
                disabled={!selectedProjectId}
              >
                Confirmar postulación
              </Button>
            )}
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label htmlFor={`${titleId}-project`} className="atp-label mb-1.5 block">
              Proyecto musical
            </label>
            <select
              id={`${titleId}-project`}
              data-modal-autofocus
              value={selectedProjectId}
              onChange={(event) => setSelectedProjectId(event.target.value)}
              disabled={isPending || hasSuccess}
              className="atp-field"
            >
              {projects.map((project) => (
                <option
                  key={project.id}
                  value={project.id}
                  disabled={project.state !== "DISPONIBLE"}
                >
                  {project.nombre} - {musicianOpportunityLabels[project.state]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${titleId}-amount`} className="atp-label mb-1.5 block">
              Caché pretendido (opcional)
            </label>
            <input
              id={`${titleId}-amount`}
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={offerAmount}
              onChange={(event) => setOfferAmount(event.target.value)}
              disabled={isPending || hasSuccess}
              placeholder="Ej.: 50000"
              className="atp-field"
            />
          </div>

          <div>
            <label htmlFor={`${titleId}-message`} className="atp-label mb-1.5 block">
              Mensaje al organizador (opcional)
            </label>
            <textarea
              id={`${titleId}-message`}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              disabled={isPending || hasSuccess}
              maxLength={1000}
              rows={3}
              placeholder="Contá brevemente tu propuesta o necesidades técnicas."
              className="atp-field"
            />
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Al confirmar, enviaremos este proyecto al organizador. La postulación quedará
            pendiente hasta que sea aceptada o rechazada.
          </p>

          {feedback && (
            <FormFeedback variant={feedback.error ? "error" : "success"}>
              {feedback.message}
            </FormFeedback>
          )}
        </div>
      </Modal>
    </>
  );
}
