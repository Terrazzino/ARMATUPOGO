"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { X } from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export type ModalSize = "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-2xl",
  xl: "max-w-3xl",
};

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  headerMeta?: ReactNode;
  closeLabel?: string;
  size?: ModalSize;
  /** En pantallas chicas (<sm) se presenta a pantalla completa para formularios extensos. */
  mobileFullscreen?: boolean;
  /** Bloquea Escape, click en backdrop y botón cerrar mientras hay una operación en curso. */
  busy?: boolean;
  /** Protege cambios sin guardar evitando cierre accidental por backdrop/Escape sin confirmación. */
  dirty?: boolean;
  returnFocusRef?: RefObject<HTMLElement | null>;
  returnFocusId?: string;
  footer?: ReactNode;
  children?: ReactNode;
}

export type ModalCloseDecision = "block" | "confirm-discard" | "close";

export function resolveModalCloseDecision({
  busy,
  dirty,
  confirmingDiscard,
}: {
  busy: boolean;
  dirty: boolean;
  confirmingDiscard: boolean;
}): ModalCloseDecision {
  if (busy) return "block";
  if (dirty && !confirmingDiscard) return "confirm-discard";
  return "close";
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  subtitle,
  headerMeta,
  closeLabel = "Cerrar diálogo",
  size = "md",
  mobileFullscreen = false,
  busy = false,
  dirty = false,
  returnFocusRef,
  returnFocusId,
  footer,
  children,
}: ModalProps) {
  const titleId = useId();
  const subtitleId = useId();
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [confirmingDiscard, setConfirmingDiscard] = useState(false);

  const latestRef = useRef({
    busy,
    dirty,
    confirmingDiscard,
    onClose,
    returnFocusRef,
    returnFocusId,
  });
  useEffect(() => {
    latestRef.current = {
      busy,
      dirty,
      confirmingDiscard,
      onClose,
      returnFocusRef,
      returnFocusId,
    };
  });

  const requestClose = () => {
    const decision = resolveModalCloseDecision({ busy, dirty, confirmingDiscard });
    if (decision === "block") return;
    if (decision === "confirm-discard") {
      setConfirmingDiscard(true);
      return;
    }
    setConfirmingDiscard(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const returnFocusEl = latestRef.current.returnFocusRef?.current ?? null;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      if (!dialogRef.current) return;
      const autoFocused = dialogRef.current.querySelector<HTMLElement>("[data-modal-autofocus], [autofocus]");
      if (autoFocused) {
        autoFocused.focus();
      } else {
        closeButtonRef.current?.focus();
      }
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        const {
          busy: currentBusy,
          dirty: currentDirty,
          confirmingDiscard: currentConfirmingDiscard,
          onClose: currentOnClose,
        } = latestRef.current;
        const decision = resolveModalCloseDecision({
          busy: currentBusy,
          dirty: currentDirty,
          confirmingDiscard: currentConfirmingDiscard,
        });
        if (decision === "block") return;
        if (decision === "confirm-discard") {
          setConfirmingDiscard(true);
          return;
        }
        setConfirmingDiscard(false);
        currentOnClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      const { returnFocusId: currentReturnFocusId } = latestRef.current;
      window.requestAnimationFrame(() => {
        if (returnFocusEl) {
          returnFocusEl.focus();
        } else if (currentReturnFocusId) {
          document.getElementById(currentReturnFocusId)?.focus();
        } else {
          previouslyFocused?.focus();
        }
      });
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`atp-modal-backdrop ${mobileFullscreen ? "!p-0 !overflow-hidden sm:!p-4 sm:!overflow-y-auto" : ""}`}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          requestClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? subtitleId : undefined}
        className={`flex w-full flex-col overflow-hidden bg-surface text-foreground shadow-[var(--shadow-modal)] ${
          mobileFullscreen
            ? "h-[100dvh] max-h-[100dvh] rounded-none border-0 sm:h-auto sm:max-h-[calc(100dvh-2rem)] sm:rounded-md sm:border sm:border-border-subtle"
            : "max-h-[calc(100dvh-2rem)] rounded-md border border-border-subtle"
        } ${SIZE_CLASSES[size]}`}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
          <div className="min-w-0">
            {eyebrow && <p className="atp-kicker mb-1">{eyebrow}</p>}
            <h2 id={titleId} className="atp-heading break-words text-2xl sm:text-[1.85rem]">
              {title}
            </h2>
            {headerMeta && <div className="mt-2">{headerMeta}</div>}
            {subtitle && (
              <p id={subtitleId} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            disabled={busy}
            aria-label={closeLabel}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-transparent text-muted-foreground transition-colors hover:border-border-control hover:bg-surface-hover hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            <AppIcon icon={X} size="md" />
          </button>
        </header>

        {confirmingDiscard && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 border-b border-warning-border bg-warning-bg px-5 py-3 text-sm text-warning-text sm:px-6"
          >
            <p className="font-medium">Tenés cambios sin guardar. ¿Querés descartarlos?</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmingDiscard(false)}
                className="atp-button atp-button-secondary min-h-9 px-3 py-1 text-xs"
              >
                Seguir editando
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmingDiscard(false);
                  onClose();
                }}
                className="atp-button atp-button-danger min-h-9 px-3 py-1 text-xs"
              >
                Descartar cambios
              </button>
            </div>
          </div>
        )}

        <div className="atp-modal-scroll min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5">
          {children}
        </div>

        {footer && (
          <footer
            className={`flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border-subtle bg-surface px-5 py-3.5 sm:px-6 ${
              mobileFullscreen ? "pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:pb-3.5" : ""
            }`}
          >
            {footer}
          </footer>
        )}
      </section>
    </div>
  );
}
