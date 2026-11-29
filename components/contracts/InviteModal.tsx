"use client";

import { useEffect, useId, useRef, useState } from "react";
import { inviteProject } from "@/app/actions/contracts";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { Modal } from "@/components/shared/Modal";
import { formatShortDateEsAr } from "@/lib/formatters";

export interface InviteModalProps {
  projectId: string;
  projectName: string;
  events: Array<{
    id: string;
    titulo: string;
    startsAt: Date | string;
  }>;
  initiallyOpen?: boolean;
}

export function InviteModal({ projectId, projectName, events, initiallyOpen = false }: InviteModalProps) {
  const formId = useId();
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id || "");
  const [offerAmount, setOfferAmount] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: boolean; message: string } | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const hasSuccess = Boolean(feedback && !feedback.error);
  const hasUnsavedChanges = !hasSuccess && Boolean(offerAmount.trim() || message.trim());

  function closeModal() {
    if (isLoading) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsOpen(false);
    setFeedback(null);
  }

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEventId) {
      setFeedback({ error: true, message: "Debés seleccionar un evento." });
      return;
    }

    setIsLoading(true);
    setFeedback(null);

    const amountNum = offerAmount ? parseFloat(offerAmount) : undefined;
    const result = await inviteProject(selectedEventId, projectId, amountNum, message);

    setIsLoading(false);

    if (result.error) {
      setFeedback({ error: true, message: result.message });
    } else {
      setFeedback({ error: false, message: "¡Invitación enviada con éxito! Podrás negociar desde tu panel." });
      closeTimerRef.current = setTimeout(() => {
        setIsOpen(false);
        setFeedback(null);
      }, 2000);
    }
  }

  if (events.length === 0) {
    return (
      <div className="border-l-2 border-border-subtle pl-3 text-sm text-muted-foreground">
        <p className="font-bold text-foreground">¿Querés contratar a {projectName}?</p>
        <p className="mt-1 max-w-xl">
          Primero debés publicar un evento activo desde tu panel de organizador.
        </p>
        <a
          href="/dashboard/organizer"
          className="atp-button atp-button-secondary mt-4 min-h-10 px-4 text-sm"
        >
          Publicar un evento
        </a>
      </div>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="atp-button atp-button-primary min-h-10 w-full px-4 text-sm uppercase tracking-[0.08em] sm:w-auto"
      >
        <span>Invitar a mi evento</span>
      </button>

      <Modal
        open={isOpen}
        onClose={closeModal}
        eyebrow="Nueva invitación"
        title={`Invitar a ${projectName}`}
        subtitle="Seleccioná el recital al que deseás invitar a esta banda."
        closeLabel="Cerrar invitación"
        busy={isLoading}
        dirty={hasUnsavedChanges}
        returnFocusRef={triggerRef}
        footer={
          <>
            <Button variant="ghost" onClick={closeModal} disabled={isLoading}>
              Cancelar
            </Button>
            <Button
              type="submit"
              form={formId}
              variant="primary"
              loading={isLoading}
              loadingText="Enviando..."
            >
              Enviar invitación
            </Button>
          </>
        }
      >
        {feedback && (
          <FormFeedback variant={feedback.error ? "error" : "success"} className="mb-4">
            {feedback.message}
          </FormFeedback>
        )}

        <form id={formId} onSubmit={handleInvite} className="space-y-4">
          <div>
            <label htmlFor="invite-event" className="atp-label mb-1.5 block">
              Seleccioná tu evento
            </label>
            <select
              id="invite-event"
              data-modal-autofocus
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              disabled={isLoading}
              className="atp-field text-sm"
            >
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titulo} ({formatShortDateEsAr(ev.startsAt)})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="invite-amount" className="atp-label mb-1.5 block">
              Propuesta inicial de caché ($) (opcional)
            </label>
            <input
              id="invite-amount"
              type="number"
              placeholder="Ej: 60000"
              value={offerAmount}
              onChange={(e) => setOfferAmount(e.target.value)}
              disabled={isLoading}
              min="0"
              className="atp-field text-sm"
            />
          </div>

          <div>
            <label htmlFor="invite-message" className="atp-label mb-1.5 block">
              Mensaje o condiciones de la propuesta
            </label>
            <textarea
              id="invite-message"
              placeholder="Hola! Nos gustaría contar con tu proyecto para esta fecha..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isLoading}
              rows={3}
              className="atp-field resize-y text-sm"
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
