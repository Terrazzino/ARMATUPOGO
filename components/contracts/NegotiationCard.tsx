"use client";

import { useId, useRef, useState } from "react";
import { ArrowLeftRight, Check } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { Modal } from "@/components/shared/Modal";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { formatCurrencyArs, formatShortDateEsAr } from "@/lib/formatters";
import { createOffer, acceptOffer, rejectOffer, cancelContract } from "@/app/actions/contracts";

export interface NegotiationCardProps {
  contract: {
    id: string;
    estado: string;
    montoPactado?: number | null;
    fechaAcuerdo?: Date | string | null;
    motivoCancelacion?: string | null;
    evento: {
      id: string;
      titulo: string;
      startsAt: Date | string;
      ubicacion: string;
    };
    proyectoMusical: {
      id: string;
      nombre: string;
      genero: string;
    };
    organizador: {
      nombre: string;
      apellido: string;
    };
    musico: {
      nombre: string;
      apellido: string;
    };
    ofertas?: Array<{
      id: string;
      monto: number;
      mensaje?: string | null;
      estado: string;
      remitenteId?: string;
      creadoEn: Date | string;
    }>;
  };
  currentUserId: string;
}

export function NegotiationCard({ contract, currentUserId }: NegotiationCardProps) {
  const cancelFormId = useId();
  const cancelTriggerRef = useRef<HTMLButtonElement>(null);
  const [isExpanding, setIsExpanding] = useState(false);
  const [counterAmount, setCounterAmount] = useState("");
  const [counterMessage, setCounterMessage] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ error?: boolean; message: string } | null>(null);

  const latestOffer = contract.ofertas?.[0];
  const isSender = latestOffer?.remitenteId === currentUserId;
  const canActOnOffer = latestOffer && latestOffer.estado === "PROPUESTA" && !isSender;
  const isFinalState = ["ACORDADO", "CANCELADO", "COMPLETADO"].includes(contract.estado);

  async function handleAccept(offerId: string) {
    setIsLoading(true);
    setFeedback(null);
    const result = await acceptOffer(offerId);
    setIsLoading(false);

    if (result.error) {
      setFeedback({ error: true, message: result.message });
    } else {
      setFeedback({ error: false, message: "¡Acuerdo cerrado exitosamente!" });
    }
  }

  async function handleReject(offerId: string) {
    setIsLoading(true);
    setFeedback(null);
    const result = await rejectOffer(offerId);
    setIsLoading(false);

    if (result.error) {
      setFeedback({ error: true, message: result.message });
    } else {
      setFeedback({ error: false, message: "Oferta rechazada." });
    }
  }

  async function handleCounterOffer(e: React.FormEvent) {
    e.preventDefault();
    if (!counterAmount || parseFloat(counterAmount) <= 0) {
      setFeedback({ error: true, message: "Ingresá un monto válido." });
      return;
    }

    setIsLoading(true);
    setFeedback(null);

    const result = await createOffer({
      contratacionId: contract.id,
      monto: parseFloat(counterAmount),
      mensaje: counterMessage,
    });

    setIsLoading(false);

    if (result.error) {
      setFeedback({ error: true, message: result.message });
    } else {
      setFeedback({ error: false, message: "Contraoferta enviada." });
      setCounterAmount("");
      setCounterMessage("");
    }
  }

  async function handleCancelContract(e: React.FormEvent) {
    e.preventDefault();
    if (!cancelReason || cancelReason.trim().length < 5) {
      setCancelError("Indicá un motivo de al menos 5 caracteres.");
      return;
    }

    setIsLoading(true);
    setCancelError(null);
    const result = await cancelContract({
      contratacionId: contract.id,
      motivoCancelacion: cancelReason,
    });
    setIsLoading(false);

    if (result.error) {
      setCancelError(result.message);
    } else {
      setShowCancelModal(false);
      setCancelReason("");
      setCancelError(null);
      setFeedback({ error: false, message: "Contratación cancelada." });
    }
  }

  function closeCancelModal() {
    if (isLoading) return;
    setShowCancelModal(false);
    setCancelError(null);
  }

  return (
    <article className="atp-card space-y-4 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-3 sm:flex-row sm:items-center">
        <div>
          <span className="atp-mono text-xs font-semibold uppercase tracking-wider text-subtle-foreground">
            Fecha: {formatShortDateEsAr(contract.evento.startsAt)}
          </span>
          <h4 className="atp-heading mt-1 text-xl">
            {contract.evento.titulo}
          </h4>
          <p className="text-xs text-muted-foreground">
            Banda: <strong className="text-foreground">{contract.proyectoMusical.nombre}</strong> ({contract.proyectoMusical.genero}) • Organizador: {contract.organizador.nombre} {contract.organizador.apellido}
          </p>
        </div>
        <div>
          <StatusBadge status={contract.estado} />
        </div>
      </div>

      {feedback && (
        <FormFeedback variant={feedback.error ? "error" : "success"}>
          {feedback.message}
        </FormFeedback>
      )}

      {contract.estado === "ACORDADO" && (
        <div className="flex items-center justify-between rounded-sm border border-success-border bg-success-bg p-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-success-text">
              Monto definitivo pactado
            </span>
            <p className="atp-mono text-2xl font-bold text-foreground">
              {formatCurrencyArs(contract.montoPactado) ?? "$0"}
            </p>
          </div>
          <StatusBadge status="ACORDADO" />
        </div>
      )}

      {contract.estado === "CANCELADO" && (
        <FormFeedback variant="error">
          <strong>Motivo de cancelación:</strong> {contract.motivoCancelacion || "No especificado"}
        </FormFeedback>
      )}

      {latestOffer && contract.estado !== "ACORDADO" && contract.estado !== "CANCELADO" && (
        <div className="space-y-2 rounded-sm border border-border-subtle bg-surface-elevated p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="atp-label">
              {isSender ? "Tu última propuesta" : "Propuesta económica recibida"}
            </span>
            <StatusBadge status={latestOffer.estado} />
          </div>

          <p className="atp-mono text-2xl font-bold text-foreground">
            {formatCurrencyArs(latestOffer.monto) ?? "$0"}
          </p>

          {latestOffer.mensaje && (
            <p className="text-sm italic leading-relaxed text-muted-foreground">
              &ldquo;{latestOffer.mensaje}&rdquo;
            </p>
          )}

          {canActOnOffer && (
            <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleAccept(latestOffer.id)}
                disabled={isLoading}
                leftIcon={<AppIcon icon={Check} size="sm" />}
              >
                Aceptar oferta y cerrar acuerdo
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsExpanding(!isExpanding)}
                leftIcon={<AppIcon icon={ArrowLeftRight} size="sm" />}
              >
                Enviar contraoferta
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleReject(latestOffer.id)}
                disabled={isLoading}
              >
                Rechazar
              </Button>
            </div>
          )}
        </div>
      )}

      {!latestOffer && contract.estado === "NEGOCIANDO" && (
        <div className="atp-feedback flex flex-col items-start justify-between gap-3 text-sm sm:flex-row sm:items-center">
          <span>Postulación inicial sin propuesta económica enviada aún.</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsExpanding(!isExpanding)}
            className="shrink-0"
          >
            Iniciar negociación
          </Button>
        </div>
      )}

      {isExpanding && !isFinalState && (
        <form
          onSubmit={handleCounterOffer}
          className="space-y-3 rounded-sm border border-border-subtle bg-surface-elevated p-4"
        >
          <h5 className="atp-heading text-lg">
            Enviar contraoferta
          </h5>

          <div>
            <label htmlFor={`counter-amount-${contract.id}`} className="atp-label mb-1.5 block">
              Nuevo monto propuesto ($) *
            </label>
            <input
              type="number"
              id={`counter-amount-${contract.id}`}
              placeholder="Ej: 75000"
              value={counterAmount}
              onChange={(e) => setCounterAmount(e.target.value)}
              disabled={isLoading}
              min="0"
              className="atp-field"
            />
          </div>

          <div>
            <label htmlFor={`counter-message-${contract.id}`} className="atp-label mb-1.5 block">
              Mensaje o justificación (opcional)
            </label>
            <textarea
              placeholder="Explicación de la contrapropuesta..."
              id={`counter-message-${contract.id}`}
              value={counterMessage}
              onChange={(e) => setCounterMessage(e.target.value)}
              disabled={isLoading}
              rows={2}
              className="atp-field"
            />
          </div>

          <div className="flex flex-wrap justify-end gap-2 border-t border-border-subtle pt-3">
            <Button variant="ghost" size="sm" onClick={() => setIsExpanding(false)}>
              Cancelar
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              loading={isLoading}
              loadingText="Enviando..."
            >
              Enviar propuesta
            </Button>
          </div>
        </form>
      )}

      {!isFinalState && (
        <div className="flex justify-end pt-2">
          <Button
            ref={cancelTriggerRef}
            variant="danger"
            size="sm"
            onClick={() => {
              setCancelError(null);
              setShowCancelModal(true);
            }}
          >
            Cancelar contratación
          </Button>
        </div>
      )}

      <Modal
        open={showCancelModal}
        onClose={closeCancelModal}
        title="¿Seguro que querés cancelar esta contratación?"
        subtitle="Esta acción dará de baja la negociación y no podrá reactivarse."
        closeLabel="Cerrar cancelación de contratación"
        size="sm"
        busy={isLoading}
        dirty={Boolean(cancelReason.trim())}
        returnFocusRef={cancelTriggerRef}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={closeCancelModal} disabled={isLoading}>
              Volver
            </Button>
            <Button
              type="submit"
              form={cancelFormId}
              variant="danger"
              size="sm"
              loading={isLoading}
              loadingText="Cancelando..."
            >
              Confirmar cancelación
            </Button>
          </>
        }
      >
        {cancelError && (
          <FormFeedback variant="error" className="mb-4">
            {cancelError}
          </FormFeedback>
        )}

        <form id={cancelFormId} onSubmit={handleCancelContract} className="space-y-3">
          <div>
            <label htmlFor={`cancel-reason-${contract.id}`} className="atp-label mb-1.5 block">
              Motivo de cancelación *
            </label>
            <textarea
              id={`cancel-reason-${contract.id}`}
              data-modal-autofocus
              value={cancelReason}
              onChange={(e) => {
                setCancelReason(e.target.value);
                if (cancelError) setCancelError(null);
              }}
              aria-invalid={Boolean(cancelError)}
              placeholder="Explicá el motivo..."
              rows={3}
              disabled={isLoading}
              className={`atp-field ${cancelError ? "border-danger-text" : ""}`}
            />
          </div>
        </form>
      </Modal>
    </article>
  );
}
