"use client";

import { useId, useState } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  eventoCreateSchema,
  eventoEditFormSchema,
  type EventoFormValues,
} from "@/lib/validations/events";
import { createEvent, updateEvent } from "@/app/actions/events";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { ImageUploadField } from "@/components/shared/ImageUploadField";
import { Modal } from "@/components/shared/Modal";
import { EVENT_IMAGE_ACCEPT, EVENT_IMAGE_MAX_BYTES } from "@/lib/event-image-constraints";
import { eventToFormValues, type EditableEvent } from "@/lib/event-form-values";

function EventModal({ mode, event, initiallyOpen = false }: { mode: "create" | "edit"; event?: EditableEvent; initiallyOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const triggerId = useId();
  const formId = useId();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverWarning, setServerWarning] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const defaults = eventToFormValues(event);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<EventoFormValues>({
    // En creación el precio es obligatorio; al editar es opcional por los eventos históricos sin Entrada.
    resolver: zodResolver(
      mode === "create" ? eventoCreateSchema : eventoEditFormSchema
    ) as Resolver<EventoFormValues>,
    defaultValues: defaults,
  });
  const eventTitle = useWatch({ control, name: "titulo" });
  const datesLocked = mode === "edit" && event?.hasActiveContracts;
  const hasUnsavedChanges = isDirty || Boolean(selectedImage) || removeImage;

  async function onSubmit(data: EventoFormValues) {
    setIsLoading(true);
    setServerError(null);
    setServerWarning(null);

    const formData = new FormData();
    const payload: Partial<EventoFormValues> = { ...data };
    delete payload.bannerUrl;
    if (datesLocked) {
      delete payload.startsAt;
      delete payload.endsAt;
    }
    formData.set("event", JSON.stringify(payload));
    formData.set("imageAction", selectedImage ? "replace" : removeImage ? "remove" : "keep");
    if (selectedImage) formData.set("image", selectedImage);

    let result;
    try {
      result = mode === "edit" && event
        ? await updateEvent(event.id, formData)
        : await createEvent(formData);
    } catch {
      setIsLoading(false);
      setServerError("No se pudo completar la operación. Intentá nuevamente.");
      return;
    }
    setIsLoading(false);

    if (result.error) {
      setServerError(result.message);
      return;
    }

    reset(defaults);
    setSelectedImage(null);
    setRemoveImage(false);
    if ("warning" in result && typeof result.warning === "string" && result.warning) {
      setServerWarning(result.warning);
      return;
    }
    closeModal();
  }

  function closeModal() {
    reset(defaults);
    setSelectedImage(null);
    setRemoveImage(false);
    setServerError(null);
    setServerWarning(null);
    setIsOpen(false);
    window.requestAnimationFrame(() => document.getElementById(triggerId)?.focus());
  }

  return (
    <>
      <button
        id={triggerId}
        type="button"
        onClick={() => setIsOpen(true)}
        className={`atp-button text-sm ${mode === "edit" ? "atp-button-secondary min-h-9 px-3 text-xs" : "atp-button-primary"}`}
      >
        {mode === "create" && <span aria-hidden="true">+</span>}
        <span>{mode === "edit" ? "Editar evento" : "Publicar Nuevo Evento"}</span>
      </button>

      <Modal
        open={isOpen}
        onClose={closeModal}
        title={mode === "edit" ? "Editar Evento" : "Publicar Recital o Fecha"}
        closeLabel="Cerrar formulario de evento"
        size="lg"
        busy={isLoading}
        dirty={hasUnsavedChanges}
        returnFocusId={triggerId}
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
              loadingText="Guardando..."
            >
              {mode === "edit" ? "Guardar cambios" : "Publicar Evento"}
            </Button>
          </>
        }
      >
        {serverError && (
          <FormFeedback variant="error" className="mb-4">
            {serverError}
          </FormFeedback>
        )}

        {serverWarning && (
          <FormFeedback variant="warning" className="mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>{serverWarning}</p>
              <Button variant="secondary" size="sm" onClick={closeModal}>
                Entendido
              </Button>
            </div>
          </FormFeedback>
        )}

        {datesLocked && (
          <FormFeedback variant="warning" className="mb-4">
            Las fechas no pueden cambiarse porque existen contrataciones activas. Podés editar los demás datos.
          </FormFeedback>
        )}

        <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-3.5 text-left">
          <div>
            <label htmlFor="event-title" className="atp-label mb-1.5 block">
              Nombre del Recital / Fecha *
            </label>
            <input
              {...register("titulo")}
              id="event-title"
              data-modal-autofocus
              type="text"
              placeholder="Ej: Noche de Punk Rock en Pichincha"
              disabled={isLoading}
              aria-invalid={Boolean(errors.titulo)}
              aria-describedby={errors.titulo ? "event-title-error" : undefined}
              className={`atp-field ${errors.titulo ? "border-danger-text" : ""}`}
            />
            {errors.titulo && (
              <p id="event-title-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                {errors.titulo.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="event-start" className="atp-label mb-1.5 block">
                Inicio del evento *
              </label>
              <input
                {...register("startsAt")}
                id="event-start"
                type="datetime-local"
                disabled={isLoading}
                readOnly={datesLocked}
                aria-disabled={datesLocked}
                aria-invalid={Boolean(errors.startsAt)}
                aria-describedby={errors.startsAt ? "event-start-error" : undefined}
                className={`atp-field ${errors.startsAt ? "border-danger-text" : ""}`}
              />
              {errors.startsAt && (
                <p id="event-start-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                  {errors.startsAt.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="event-end" className="atp-label mb-1.5 block">
                Fin del evento *
              </label>
              <input
                {...register("endsAt")}
                id="event-end"
                type="datetime-local"
                disabled={isLoading}
                readOnly={datesLocked}
                aria-disabled={datesLocked}
                aria-invalid={Boolean(errors.endsAt)}
                aria-describedby={errors.endsAt ? "event-end-error" : undefined}
                className={`atp-field ${errors.endsAt ? "border-danger-text" : ""}`}
              />
              {errors.endsAt && (
                <p id="event-end-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                  {errors.endsAt.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="event-capacity" className="atp-label mb-1.5 block">
                Cupos de Bandas Requeridos *
              </label>
              <input
                {...register("cantidadMusicosRequerida", { valueAsNumber: true })}
                id="event-capacity"
                type="number"
                min="1"
                max="50"
                disabled={isLoading}
                aria-invalid={Boolean(errors.cantidadMusicosRequerida)}
                aria-describedby={errors.cantidadMusicosRequerida ? "event-capacity-error" : undefined}
                className={`atp-field ${errors.cantidadMusicosRequerida ? "border-danger-text" : ""}`}
              />
              {errors.cantidadMusicosRequerida && (
                <p id="event-capacity-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                  {errors.cantidadMusicosRequerida.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:items-start">
            <div className="grid grid-rows-[2.75rem_auto_auto]">
              <label htmlFor="event-venue" className="atp-label flex items-end pb-2">
                Nombre del Recinto / Sala
              </label>
              <input
                {...register("nombreLugar")}
                id="event-venue"
                type="text"
                placeholder="Ej: Floyd"
                disabled={isLoading}
                className="atp-field"
              />
            </div>

            <div className="grid grid-rows-[2.75rem_auto_auto]">
              <label htmlFor="event-location" className="atp-label flex items-end pb-2">
                Dirección / Ubicación *
              </label>
              <input
                {...register("ubicacion")}
                id="event-location"
                type="text"
                placeholder="Dorrego 1362"
                disabled={isLoading}
                aria-invalid={Boolean(errors.ubicacion)}
                aria-describedby={errors.ubicacion ? "event-location-error" : undefined}
                className={`atp-field ${errors.ubicacion ? "border-danger-text" : ""}`}
              />
              {errors.ubicacion && (
                <p id="event-location-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                  {errors.ubicacion.message}
                </p>
              )}
            </div>

            <div className="grid grid-rows-[2.75rem_auto_auto]">
              <label htmlFor="event-city" className="atp-label flex items-end pb-2">
                Ciudad
              </label>
              <input
                {...register("ciudad")}
                id="event-city"
                type="text"
                placeholder="Rosario"
                disabled={isLoading}
                className="atp-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:items-start">
            <div>
              <label htmlFor="event-ticket-price" className="atp-label mb-1.5 block">
                Precio de entrada ($){mode === "create" ? " *" : ""}
              </label>
              <input
                {...register("precioEntrada", {
                  setValueAs: (value) => value === "" || value == null ? undefined : Number(value),
                })}
                id="event-ticket-price"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                placeholder="Ej: 10000"
                disabled={isLoading}
                aria-invalid={Boolean(errors.precioEntrada)}
                aria-describedby={errors.precioEntrada ? "event-ticket-price-help event-ticket-price-error" : "event-ticket-price-help"}
                className={`atp-field ${errors.precioEntrada ? "border-danger-text" : ""}`}
              />
              <p id="event-ticket-price-help" className="mt-1 text-xs text-subtle-foreground">
                Ingresá 0 si la entrada es gratuita.
              </p>
              {errors.precioEntrada && (
                <p id="event-ticket-price-error" role="alert" className="mt-1 text-xs font-medium text-danger-text">
                  {errors.precioEntrada.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="event-fee" className="atp-label mb-1.5 block">
                Caché Ofrecido ($) (Opcional)
              </label>
              <input
                {...register("cacheOfrecido", { setValueAs: (value) => value === "" ? null : Number(value) })}
                id="event-fee"
                type="number"
                placeholder="Ej: 80000"
                min="0"
                disabled={isLoading}
                className="atp-field"
              />
            </div>
          </div>

          <ImageUploadField
            label="Flyer del recital (opcional)"
            helpText={mode === "create"
              ? "Una vez publicada la fecha, vas a poder cargar el flyer desde Editar evento."
              : "JPG, PNG o WebP estático. Máximo 5 MiB, entre 400×500 y 4000×5000 px."}
            accept={EVENT_IMAGE_ACCEPT}
            maxBytes={EVENT_IMAGE_MAX_BYTES}
            currentImageUrl={event?.bannerUrl}
            previewAlt={`Vista previa del flyer de ${eventTitle || "el recital"}`}
            selectedFile={selectedImage}
            removed={removeImage}
            disabled={isLoading || mode === "create"}
            previewClassName="aspect-[4/5]"
            onSelect={(file) => { setSelectedImage(file); setRemoveImage(false); }}
            onClearSelection={() => setSelectedImage(null)}
            onRemove={() => setRemoveImage(true)}
            onRestore={() => setRemoveImage(false)}
          />

          <div>
            <label htmlFor="event-description" className="atp-label mb-1.5 block">
              Descripción y Requerimientos Técnicos
            </label>
            <textarea
              {...register("descripcion")}
              id="event-description"
              placeholder="Detalles sobre backline disponible, pruebas de sonido, horarios y propuesta del recital..."
              disabled={isLoading}
              rows={3}
              className="atp-field"
            />
          </div>
        </form>
      </Modal>
    </>
  );
}

export function CreateEventModal({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  return <EventModal mode="create" initiallyOpen={initiallyOpen} />;
}

export function EditEventModal({ event, initiallyOpen = false }: { event: EditableEvent; initiallyOpen?: boolean }) {
  return <EventModal mode="edit" event={event} initiallyOpen={initiallyOpen} />;
}
