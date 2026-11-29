"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createRating } from "@/app/actions/ratings";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { Modal } from "@/components/shared/Modal";
import { RockStarIcon } from "@/components/ratings/RockStarRating";
import { RockStarRatingSelector } from "@/components/ratings/RockStarRatingSelector";

export interface RatingModalProps {
  contractId: string;
  targetName: string;
  triggerLabel?: string;
  initiallyOpen?: boolean;
}

export function RatingModal({ contractId, targetName, triggerLabel, initiallyOpen = false }: RatingModalProps) {
  const router = useRouter();
  const formId = useId();
  const scoreLabelId = useId();
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: boolean; message: string } | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const hasSuccess = Boolean(feedback && !feedback.error);
  const hasUnsavedChanges = !hasSuccess && (score !== null || Boolean(comment.trim()));

  async function handleRating(e: React.FormEvent) {
    e.preventDefault();

    if (score === null) {
      setFeedback({ error: true, message: "Seleccioná una puntuación entre 1 y 5." });
      return;
    }

    setIsLoading(true);
    setFeedback(null);

    const result = await createRating({
      contratacionId: contractId,
      puntaje: score,
      comentario: comment,
    });

    if (result.error) {
      setIsLoading(false);
      setFeedback({ error: true, message: result.message });
    } else {
      setFeedback({ error: false, message: "¡Valoración registrada con éxito!" });
      closeTimerRef.current = setTimeout(() => {
        setIsOpen(false);
        setIsLoading(false);
        router.refresh();
      }, 1200);
    }
  }

  function openModal() {
    setScore(null);
    setComment("");
    setFeedback(null);
    setIsOpen(true);
  }

  function closeModal() {
    if (isLoading) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsOpen(false);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openModal}
        className="atp-button atp-button-secondary text-xs"
      >
        <RockStarIcon size={18} />
        <span>{triggerLabel ?? `Calificar a ${targetName}`}</span>
      </button>

      <Modal
        open={isOpen}
        onClose={closeModal}
        title={`Valorar a ${targetName}`}
        closeLabel="Cerrar formulario de valoración"
        size="sm"
        busy={isLoading}
        dirty={hasUnsavedChanges}
        returnFocusRef={triggerRef}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={closeModal} disabled={isLoading}>
              Cancelar
            </Button>
            <Button
              type="submit"
              form={formId}
              variant="primary"
              size="sm"
              loading={isLoading}
              loadingText="Guardando..."
              disabled={score === null}
            >
              Enviar calificación
            </Button>
          </>
        }
      >
        {feedback && (
          <FormFeedback variant={feedback.error ? "error" : "success"} className="mb-4">
            {feedback.message}
          </FormFeedback>
        )}

        <form id={formId} onSubmit={handleRating} className="space-y-4">
          <div>
            <span id={scoreLabelId} className="atp-label mb-2 block">
              Puntuación
            </span>
            <RockStarRatingSelector
              value={score}
              onChange={setScore}
              labelledBy={scoreLabelId}
              disabled={isLoading}
            />
          </div>

          <div>
            <label htmlFor="rating-comment" className="atp-label mb-1.5 block">
              Comentario o reseña (opcional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              id="rating-comment"
              placeholder="Compartí tu experiencia trabajando juntos en la fecha..."
              rows={3}
              disabled={isLoading}
              className="atp-field"
            />
          </div>
        </form>
      </Modal>
    </>
  );
}
