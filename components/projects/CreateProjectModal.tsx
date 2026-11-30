"use client";

import { useId, useState, type ReactNode } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  proyectoMusicalSchema,
  type ProyectoMusicalFormInput,
  type ProyectoMusicalInput,
} from "@/lib/validations/projects";
import { createProject, updateProject } from "@/app/actions/projects";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { ImageUploadField } from "@/components/shared/ImageUploadField";
import { Modal } from "@/components/shared/Modal";
import { PROJECT_IMAGE_ACCEPT, PROJECT_IMAGE_MAX_BYTES } from "@/lib/project-image-constraints";
import {
  projectToFormValues,
  type EditableProject,
} from "@/lib/project-form-values";

export type { EditableProject } from "@/lib/project-form-values";

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="atp-label mb-1.5 block">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-danger-text">{error}</p>}
    </div>
  );
}

function ProjectModal({ mode, project, initiallyOpen = false }: { mode: "create" | "edit"; project?: EditableProject; initiallyOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const triggerId = useId();
  const formId = useId();
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverWarning, setServerWarning] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const defaults = projectToFormValues(project);
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<ProyectoMusicalFormInput, unknown, ProyectoMusicalInput>({
    resolver: zodResolver(proyectoMusicalSchema),
    defaultValues: defaults,
  });
  const links = useFieldArray({ control, name: "enlacesPersonalizados" });
  const projectName = useWatch({ control, name: "nombre" });
  const hasUnsavedChanges = isDirty || Boolean(selectedImage) || removeImage;

  function resetDraft() {
    reset(defaults);
    setSelectedImage(null);
    setRemoveImage(false);
    setServerError(null);
    setServerWarning(null);
  }

  function closeModal() {
    resetDraft();
    setIsOpen(false);
    window.requestAnimationFrame(() => document.getElementById(triggerId)?.focus());
  }

  async function onSubmit(data: ProyectoMusicalInput) {
    setIsLoading(true);
    setServerError(null);
    setServerWarning(null);
    const formData = new FormData();
    const projectPayload = { ...data };
    delete projectPayload.imagenUrl;
    formData.set("project", JSON.stringify(projectPayload));
    formData.set("imageAction", selectedImage ? "replace" : removeImage ? "remove" : "keep");
    if (selectedImage) formData.set("image", selectedImage);

    let result;
    try {
      result = mode === "edit" && project ? await updateProject(project.id, formData) : await createProject(formData);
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
    setIsOpen(false);
  }

  const title = mode === "edit" ? "Editar Proyecto Musical" : "Nuevo Proyecto Musical";

  return (
    <>
      <button id={triggerId} type="button" onClick={() => setIsOpen(true)} className={`atp-button text-sm ${mode === "edit" ? "atp-button-secondary" : "atp-button-primary"}`}>
        {mode === "create" && <span aria-hidden="true">+</span>}
        <span>{mode === "edit" ? "Editar proyecto" : "Crear Proyecto Musical"}</span>
      </button>

      <Modal
        open={isOpen}
        onClose={closeModal}
        title={title}
        closeLabel="Cerrar formulario de proyecto"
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
              {mode === "edit" ? "Guardar cambios" : "Guardar Proyecto"}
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

        <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-3.5 text-left">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <Field label="Nombre Artístico *" id={`${triggerId}-name`} error={errors.nombre?.message}>
              <input {...register("nombre")} id={`${triggerId}-name`} data-modal-autofocus type="text" placeholder="Ej: Los Pogo Boys" disabled={isLoading} aria-invalid={Boolean(errors.nombre)} aria-describedby={errors.nombre ? `${triggerId}-name-error` : undefined} className={`atp-field ${errors.nombre ? "border-danger-text" : ""}`} />
            </Field>
            <Field label="Género Musical *" id={`${triggerId}-genre`} error={errors.genero?.message}>
              <input {...register("genero")} id={`${triggerId}-genre`} type="text" placeholder="Ej: Punk Rock / Indie" disabled={isLoading} aria-invalid={Boolean(errors.genero)} aria-describedby={errors.genero ? `${triggerId}-genre-error` : undefined} className={`atp-field ${errors.genero ? "border-danger-text" : ""}`} />
            </Field>
          </div>
          <Field label="Descripción y Propuesta" id={`${triggerId}-description`} error={errors.descripcion?.message}>
            <textarea {...register("descripcion")} id={`${triggerId}-description`} rows={3} placeholder="Sonido, trayectoria e integrantes..." disabled={isLoading} aria-invalid={Boolean(errors.descripcion)} aria-describedby={errors.descripcion ? `${triggerId}-description-error` : undefined} className={`atp-field ${errors.descripcion ? "border-danger-text" : ""}`} />
          </Field>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <Field label="Caché orientativo ($)" id={`${triggerId}-fee`} error={errors.cacheAproximado?.message}>
              <input {...register("cacheAproximado", { setValueAs: (value) => value === "" ? null : Number(value) })} id={`${triggerId}-fee`} type="number" min="0" placeholder="50000" disabled={isLoading} aria-invalid={Boolean(errors.cacheAproximado)} aria-describedby={errors.cacheAproximado ? `${triggerId}-fee-error` : undefined} className={`atp-field ${errors.cacheAproximado ? "border-danger-text" : ""}`} />
            </Field>
            <Field label="Ciudad" id={`${triggerId}-city`}>
              <input {...register("ciudad")} id={`${triggerId}-city`} type="text" placeholder="Rosario" disabled={isLoading} className="atp-field" />
            </Field>
          </div>
          <ImageUploadField label="Imagen del proyecto (opcional)" helpText="JPG, PNG o WebP estático. Máximo 5 MiB, entre 64×64 y 4096×4096 px." accept={PROJECT_IMAGE_ACCEPT} maxBytes={PROJECT_IMAGE_MAX_BYTES} currentImageUrl={project?.imagenUrl} previewAlt={`Vista previa de ${projectName || "la imagen del proyecto"}`} selectedFile={selectedImage} removed={removeImage} disabled={isLoading} onSelect={(file) => { setSelectedImage(file); setRemoveImage(false); }} onClearSelection={() => setSelectedImage(null)} onRemove={() => setRemoveImage(true)} onRestore={() => setRemoveImage(false)} />
          <div className="grid grid-cols-1 gap-3.5 border-t border-border-subtle pt-3 sm:grid-cols-2">
            <Field label="Link de Spotify" id={`${triggerId}-spotify`} error={errors.spotifyUrl?.message}><input {...register("spotifyUrl")} id={`${triggerId}-spotify`} type="url" placeholder="https://open.spotify.com/..." disabled={isLoading} className="atp-field" /></Field>
            <Field label="Link de YouTube" id={`${triggerId}-youtube`} error={errors.youtubeUrl?.message}><input {...register("youtubeUrl")} id={`${triggerId}-youtube`} type="url" placeholder="https://youtube.com/..." disabled={isLoading} className="atp-field" /></Field>
            <Field label="Link de Instagram" id={`${triggerId}-instagram`} error={errors.instagramUrl?.message}><input {...register("instagramUrl")} id={`${triggerId}-instagram`} type="url" placeholder="https://instagram.com/..." disabled={isLoading} className="atp-field" /></Field>
            <Field label="Sitio Web / Linktree" id={`${triggerId}-website`} error={errors.sitioWebUrl?.message}><input {...register("sitioWebUrl")} id={`${triggerId}-website`} type="url" placeholder="https://linktr.ee/..." disabled={isLoading} className="atp-field" /></Field>
          </div>
          <fieldset className="space-y-3 border-t border-border-subtle pt-3">
            <legend className="atp-label">Otros enlaces</legend>
            {links.fields.map((field, index) => (
              <div key={field.id} className="grid gap-2 sm:grid-cols-[1fr_1.5fr_auto]">
                <input {...register(`enlacesPersonalizados.${index}.title`)} aria-label={`Título del enlace ${index + 1}`} placeholder="Título" disabled={isLoading} className="atp-field" />
                <input {...register(`enlacesPersonalizados.${index}.url`)} aria-label={`URL del enlace ${index + 1}`} type="url" placeholder="https://..." disabled={isLoading} className="atp-field" />
                <Button variant="ghost" size="sm" onClick={() => links.remove(index)} disabled={isLoading}>Quitar</Button>
              </div>
            ))}
            {errors.enlacesPersonalizados?.message && <p role="alert" className="text-xs font-medium text-danger-text">{errors.enlacesPersonalizados.message}</p>}
            <Button variant="secondary" size="sm" onClick={() => links.append({ title: "", url: "" })} disabled={isLoading}>Agregar enlace</Button>
          </fieldset>
        </form>
      </Modal>
    </>
  );
}

export function CreateProjectModal({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  return <ProjectModal mode="create" initiallyOpen={initiallyOpen} />;
}

export function EditProjectModal({ project, initiallyOpen = false }: { project: EditableProject; initiallyOpen?: boolean }) {
  return <ProjectModal mode="edit" project={project} initiallyOpen={initiallyOpen} />;
}
