"use client";

import { useId, useState, type ReactNode } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Camera,
  Disc3,
  Globe,
  Link2,
  Lock,
  Pencil,
  Play,
  Plus,
  Trash2,
} from "lucide-react";
import {
  proyectoMusicalSchema,
  type ProyectoMusicalFormInput,
  type ProyectoMusicalInput,
} from "@/lib/validations/projects";
import { createProject, updateProject } from "@/app/actions/projects";
import { Button } from "@/components/shared/Button";
import { FormFeedback } from "@/components/shared/FormField";
import { AppIcon } from "@/components/shared/Icon";
import { ImageUploadField } from "@/components/shared/ImageUploadField";
import { Modal } from "@/components/shared/Modal";
import { PROJECT_IMAGE_ACCEPT, PROJECT_IMAGE_MAX_BYTES } from "@/lib/project-image-constraints";
import {
  projectToFormValues,
  type EditableProject,
} from "@/lib/project-form-values";
import { parseOptionalCacheInput } from "@/lib/decimal";

export type { EditableProject } from "@/lib/project-form-values";

function Field({
  label,
  id,
  error,
  helpText,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  helpText?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="atp-label mb-1.5 block">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-signal-red">
            *
          </span>
        )}
      </label>
      {children}
      {helpText && (
        <p id={`${id}-help`} className="mt-1.5 text-xs leading-relaxed text-subtle-foreground">
          {helpText}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger-text"
        >
          <AppIcon icon={AlertCircle} size="sm" className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

function FormSection({
  title,
  description,
  children,
  first = false,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  first?: boolean;
}) {
  return (
    <section className={first ? "space-y-3.5" : "space-y-3.5 border-t border-border-subtle/70 pt-4"}>
      <div>
        <h3 className="font-display text-lg leading-none tracking-[0.03em] text-foreground uppercase sm:text-xl">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-subtle-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

function ProjectModal({
  mode,
  project,
  initiallyOpen = false,
}: {
  mode: "create" | "edit";
  project?: EditableProject;
  initiallyOpen?: boolean;
}) {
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
      result =
        mode === "edit" && project
          ? await updateProject(project.id, formData)
          : await createProject(formData);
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

  const title = mode === "edit" ? "Editar proyecto musical" : "Nuevo proyecto musical";
  const subtitle =
    mode === "edit"
      ? "Actualizá la identidad, imagen o condiciones de contratación de tu propuesta."
      : "Completá los datos de tu banda o propuesta solista para postularte a fechas en vivo.";

  return (
    <>
      <button
        id={triggerId}
        type="button"
        onClick={() => setIsOpen(true)}
        className={`atp-button text-sm ${mode === "edit" ? "atp-button-secondary" : "atp-button-primary"}`}
      >
        <AppIcon icon={mode === "edit" ? Pencil : Plus} size="sm" />
        <span>{mode === "edit" ? "Editar proyecto" : "Crear proyecto musical"}</span>
      </button>

      <Modal
        open={isOpen}
        onClose={closeModal}
        eyebrow={mode === "edit" ? "Gestión de proyecto" : "Tu música en la escena"}
        title={title}
        subtitle={subtitle}
        closeLabel="Cerrar formulario de proyecto"
        size="xl"
        mobileFullscreen
        busy={isLoading}
        dirty={hasUnsavedChanges}
        returnFocusId={triggerId}
        footer={
          <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row sm:items-center">
            <Button
              variant="ghost"
              onClick={closeModal}
              disabled={isLoading}
              className="w-full whitespace-nowrap sm:w-auto"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              form={formId}
              variant="primary"
              loading={isLoading}
              loadingText="Guardando..."
              className="w-full whitespace-nowrap sm:w-auto"
            >
              {mode === "edit" ? "Guardar cambios" : "Guardar proyecto"}
            </Button>
          </div>
        }
      >
        {serverError && (
          <FormFeedback variant="error" className="mb-5">
            {serverError}
          </FormFeedback>
        )}

        {serverWarning && (
          <FormFeedback variant="warning" className="mb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>{serverWarning}</p>
              <Button variant="secondary" size="sm" onClick={closeModal}>
                Entendido
              </Button>
            </div>
          </FormFeedback>
        )}

        <form id={formId} onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 text-left">
          {/* 1. Identidad artística */}
          <FormSection
            first
            title="Identidad artística"
            description="Información pública visible en tu perfil y en la búsqueda de bandas."
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Nombre artístico"
                id={`${triggerId}-name`}
                required
                error={errors.nombre?.message}
              >
                <input
                  {...register("nombre")}
                  id={`${triggerId}-name`}
                  data-modal-autofocus
                  type="text"
                  placeholder="Ej: Los Pogo Boys"
                  disabled={isLoading}
                  aria-invalid={Boolean(errors.nombre)}
                  aria-describedby={errors.nombre ? `${triggerId}-name-error` : undefined}
                  className={`atp-field ${errors.nombre ? "border-danger-text" : ""}`}
                />
              </Field>

              <Field
                label="Género musical"
                id={`${triggerId}-genre`}
                required
                error={errors.genero?.message}
              >
                <input
                  {...register("genero")}
                  id={`${triggerId}-genre`}
                  type="text"
                  placeholder="Ej: Punk rock / Indie"
                  disabled={isLoading}
                  aria-invalid={Boolean(errors.genero)}
                  aria-describedby={errors.genero ? `${triggerId}-genre-error` : undefined}
                  className={`atp-field ${errors.genero ? "border-danger-text" : ""}`}
                />
              </Field>
            </div>

            <Field
              label="Ciudad"
              id={`${triggerId}-city`}
              error={errors.ciudad?.message}
            >
              <input
                {...register("ciudad")}
                id={`${triggerId}-city`}
                type="text"
                placeholder="Ej: Rosario"
                disabled={isLoading}
                aria-invalid={Boolean(errors.ciudad)}
                aria-describedby={errors.ciudad ? `${triggerId}-city-error` : undefined}
                className={`atp-field ${errors.ciudad ? "border-danger-text" : ""}`}
              />
            </Field>

            <Field
              label="Descripción y propuesta artística"
              id={`${triggerId}-description`}
              error={errors.descripcion?.message}
            >
              <textarea
                {...register("descripcion")}
                id={`${triggerId}-description`}
                rows={3}
                placeholder="Contá brevemente tu sonido, trayectoria, formación e influencias..."
                disabled={isLoading}
                aria-invalid={Boolean(errors.descripcion)}
                aria-describedby={errors.descripcion ? `${triggerId}-description-error` : undefined}
                className={`atp-field ${errors.descripcion ? "border-danger-text" : ""}`}
              />
            </Field>
          </FormSection>

          {/* 2. Imagen del proyecto */}
          <FormSection
            title="Imagen del proyecto"
            description="Foto o logo representativo en formato cuadrado."
          >
            <ImageUploadField
              label="Imagen del proyecto (opcional)"
              hideLegend
              helpText="JPG, PNG o WebP estático. Máximo 5 MiB, entre 64×64 y 4096×4096 px."
              accept={PROJECT_IMAGE_ACCEPT}
              maxBytes={PROJECT_IMAGE_MAX_BYTES}
              currentImageUrl={project?.imagenUrl}
              placeholderSrc="/branding/editorial/project-placeholder.webp"
              previewAlt={`Vista previa de ${projectName || "la imagen del proyecto"}`}
              selectedFile={selectedImage}
              removed={removeImage}
              disabled={isLoading}
              onSelect={(file) => {
                setSelectedImage(file);
                setRemoveImage(false);
              }}
              onClearSelection={() => setSelectedImage(null)}
              onRemove={() => setRemoveImage(true)}
              onRestore={() => setRemoveImage(false)}
            />
          </FormSection>

          {/* 3. Condiciones de contratación */}
          <FormSection title="Condiciones de contratación">
            <div className="max-w-sm">
              <Field
                label="Caché orientativo (ARS)"
                id={`${triggerId}-fee`}
                error={errors.cacheAproximado?.message}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="atp-mono pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-sm text-subtle-foreground"
                  >
                    $
                  </span>
                  <input
                    {...register("cacheAproximado", {
                      setValueAs: parseOptionalCacheInput,
                    })}
                    id={`${triggerId}-fee`}
                    type="number"
                    min="0"
                    inputMode="numeric"
                    placeholder="50000"
                    disabled={isLoading}
                    aria-invalid={Boolean(errors.cacheAproximado)}
                    aria-describedby={
                      errors.cacheAproximado
                        ? `${triggerId}-fee-privacy ${triggerId}-fee-error`
                        : `${triggerId}-fee-privacy`
                    }
                    className={`atp-field atp-mono pl-8 ${
                      errors.cacheAproximado ? "border-danger-text" : ""
                    }`}
                  />
                </div>
              </Field>
            </div>

            <p
              id={`${triggerId}-fee-privacy`}
              className="flex items-start gap-2 rounded-sm border border-border-subtle/70 bg-canvas/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground"
            >
              <AppIcon icon={Lock} size="sm" className="mt-0.5 shrink-0 text-subtle-foreground" />
              <span>
                Información privada de referencia para la contratación. Solo es visible para vos y
                organizadores autenticados; nunca se muestra al público general.
              </span>
            </p>
          </FormSection>

          {/* 4. Música y redes */}
          <FormSection
            title="Música y redes"
            description="Opcionales. Agregá enlaces para que organizadores y público escuchen tu material."
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <Field
                label="Spotify"
                id={`${triggerId}-spotify`}
                error={errors.spotifyUrl?.message}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-subtle-foreground"
                  >
                    <AppIcon icon={Disc3} size="sm" />
                  </span>
                  <input
                    {...register("spotifyUrl")}
                    id={`${triggerId}-spotify`}
                    type="url"
                    placeholder="https://open.spotify.com/..."
                    disabled={isLoading}
                    aria-invalid={Boolean(errors.spotifyUrl)}
                    aria-describedby={errors.spotifyUrl ? `${triggerId}-spotify-error` : undefined}
                    className={`atp-field pl-9 ${errors.spotifyUrl ? "border-danger-text" : ""}`}
                  />
                </div>
              </Field>

              <Field
                label="YouTube"
                id={`${triggerId}-youtube`}
                error={errors.youtubeUrl?.message}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-subtle-foreground"
                  >
                    <AppIcon icon={Play} size="sm" />
                  </span>
                  <input
                    {...register("youtubeUrl")}
                    id={`${triggerId}-youtube`}
                    type="url"
                    placeholder="https://youtube.com/..."
                    disabled={isLoading}
                    aria-invalid={Boolean(errors.youtubeUrl)}
                    aria-describedby={errors.youtubeUrl ? `${triggerId}-youtube-error` : undefined}
                    className={`atp-field pl-9 ${errors.youtubeUrl ? "border-danger-text" : ""}`}
                  />
                </div>
              </Field>

              <Field
                label="Instagram"
                id={`${triggerId}-instagram`}
                error={errors.instagramUrl?.message}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-subtle-foreground"
                  >
                    <AppIcon icon={Camera} size="sm" />
                  </span>
                  <input
                    {...register("instagramUrl")}
                    id={`${triggerId}-instagram`}
                    type="url"
                    placeholder="https://instagram.com/..."
                    disabled={isLoading}
                    aria-invalid={Boolean(errors.instagramUrl)}
                    aria-describedby={
                      errors.instagramUrl ? `${triggerId}-instagram-error` : undefined
                    }
                    className={`atp-field pl-9 ${errors.instagramUrl ? "border-danger-text" : ""}`}
                  />
                </div>
              </Field>

              <Field
                label="Sitio web"
                id={`${triggerId}-website`}
                error={errors.sitioWebUrl?.message}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-subtle-foreground"
                  >
                    <AppIcon icon={Globe} size="sm" />
                  </span>
                  <input
                    {...register("sitioWebUrl")}
                    id={`${triggerId}-website`}
                    type="url"
                    placeholder="https://linktr.ee/..."
                    disabled={isLoading}
                    aria-invalid={Boolean(errors.sitioWebUrl)}
                    aria-describedby={errors.sitioWebUrl ? `${triggerId}-website-error` : undefined}
                    className={`atp-field pl-9 ${errors.sitioWebUrl ? "border-danger-text" : ""}`}
                  />
                </div>
              </Field>
            </div>

            <fieldset className="space-y-3 pt-1">
              <legend className="atp-label flex items-center gap-1.5">
                <AppIcon icon={Link2} size="sm" className="text-subtle-foreground" />
                <span>Enlaces personalizados</span>
              </legend>

              {links.fields.length > 0 && (
                <div className="space-y-2.5">
                  {links.fields.map((field, index) => {
                    const itemError = errors.enlacesPersonalizados?.[index];
                    return (
                      <div key={field.id} className="space-y-1">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1.5fr_auto]">
                          <input
                            {...register(`enlacesPersonalizados.${index}.title`)}
                            aria-label={`Título del enlace ${index + 1}`}
                            placeholder="Ej: Bandcamp"
                            disabled={isLoading}
                            aria-invalid={Boolean(itemError?.title)}
                            className={`atp-field ${itemError?.title ? "border-danger-text" : ""}`}
                          />
                          <input
                            {...register(`enlacesPersonalizados.${index}.url`)}
                            aria-label={`URL del enlace ${index + 1}`}
                            type="url"
                            placeholder="https://..."
                            disabled={isLoading}
                            aria-invalid={Boolean(itemError?.url)}
                            className={`atp-field ${itemError?.url ? "border-danger-text" : ""}`}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => links.remove(index)}
                            disabled={isLoading}
                            aria-label={`Quitar enlace ${index + 1}`}
                            leftIcon={<AppIcon icon={Trash2} size="sm" />}
                            className="justify-center text-muted-foreground hover:text-danger-text"
                          >
                            Quitar
                          </Button>
                        </div>
                        {(itemError?.title?.message || itemError?.url?.message) && (
                          <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-danger-text">
                            <AppIcon icon={AlertCircle} size="sm" className="h-3.5 w-3.5 shrink-0" />
                            <span>{itemError?.title?.message || itemError?.url?.message}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {errors.enlacesPersonalizados?.message && (
                <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-danger-text">
                  <AppIcon icon={AlertCircle} size="sm" className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.enlacesPersonalizados.message}</span>
                </p>
              )}

              <Button
                variant="secondary"
                size="sm"
                onClick={() => links.append({ title: "", url: "" })}
                disabled={isLoading}
                leftIcon={<AppIcon icon={Plus} size="sm" />}
              >
                Agregar enlace
              </Button>
            </fieldset>
          </FormSection>
        </form>
      </Modal>
    </>
  );
}

export function CreateProjectModal({ initiallyOpen = false }: { initiallyOpen?: boolean }) {
  return <ProjectModal mode="create" initiallyOpen={initiallyOpen} />;
}

export function EditProjectModal({
  project,
  initiallyOpen = false,
}: {
  project: EditableProject;
  initiallyOpen?: boolean;
}) {
  return <ProjectModal mode="edit" project={project} initiallyOpen={initiallyOpen} />;
}
