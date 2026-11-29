/**
 * Formulario de registro de usuario
 * Client Component para interactividad
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Eye,
  EyeOff,
  Guitar,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useForm, useWatch, type FieldErrors, type Resolver } from "react-hook-form";
import { registerUser } from "@/app/actions/auth";
import { Button } from "@/components/shared/Button";
import {
  FormFeedback,
  FormField,
  getFieldDescribedBy,
  Input,
} from "@/components/shared/FormField";
import { AppIcon } from "@/components/shared/Icon";
import {
  registroSchemaConConfirm,
  type RegistroInputConConfirm,
} from "@/lib/validations/auth";

const registerResolver: Resolver<RegistroInputConConfirm> = async (values) => {
  const parsed = registroSchemaConConfirm.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }

  const fieldErrors: FieldErrors<RegistroInputConConfirm> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof RegistroInputConConfirm | undefined;
    if (field && !fieldErrors[field]) {
      fieldErrors[field] = { type: issue.code, message: issue.message };
    }
  }

  return { values: {}, errors: fieldErrors };
};

const ROLE_OPTIONS = [
  {
    value: "MUSICO" as const,
    title: "Soy músico",
    description: "Encontrá fechas, postulá tu proyecto y subite al escenario.",
    icon: Guitar,
  },
  {
    value: "ORGANIZADOR" as const,
    title: "Soy organizador",
    description: "Publicá recitales, descubrí artistas y organizá tus fechas.",
    icon: CalendarDays,
  },
];

export function RegisterForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegistroInputConConfirm>({
    resolver: registerResolver,
    defaultValues: {
      rol: "MUSICO",
      agreeTerms: false,
    },
  });

  const selectedRole = useWatch({ control, name: "rol" });

  async function onSubmit(data: RegistroInputConConfirm) {
    setIsLoading(true);
    setServerError(null);

    const result = await registerUser(data);

    if (result?.error) {
      setServerError(result.message);
      setIsLoading(false);
      return;
    }

    router.push("/auth/login?registered=true");
  }

  const roleDescribedBy = [
    "register-role-note",
    errors.rol ? "register-role-error" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {/* 1. Selector de rol */}
      <fieldset aria-describedby={roleDescribedBy} disabled={isLoading}>
        <legend className="mb-2.5 text-sm font-semibold text-foreground">
          ¿Cómo querés participar?
        </legend>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
          {ROLE_OPTIONS.map((option) => {
            const isSelected = selectedRole === option.value;
            return (
              <label
                key={option.value}
                className={`group relative flex cursor-pointer items-start gap-3 rounded-md border p-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-focus-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-canvas lg:gap-2.5 lg:p-3 xl:gap-3 xl:p-3.5 ${
                  isSelected
                    ? "border-brand-red bg-primary-action/12 text-foreground"
                    : "border-border-control/75 bg-surface text-foreground hover:border-border-control hover:bg-surface-elevated"
                } ${isLoading ? "cursor-not-allowed opacity-60" : ""}`}
              >
                <input
                  {...register("rol")}
                  type="radio"
                  value={option.value}
                  disabled={isLoading}
                  className="sr-only"
                />

                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors lg:h-8 lg:w-8 xl:h-9 xl:w-9 ${
                    isSelected
                      ? "border-brand-red/60 bg-primary-action/20 text-signal-red"
                      : "border-border-subtle bg-surface-elevated text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  <AppIcon icon={option.icon} size="md" />
                </span>

                <span className="min-w-0 flex-1 pr-6">
                  <span className="block text-sm font-semibold leading-snug text-foreground">
                    {option.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                    {option.description}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute top-3.5 right-3.5 flex h-5 w-5 items-center justify-center rounded-full border transition-colors lg:top-3 lg:right-3 xl:top-3.5 xl:right-3.5 ${
                    isSelected
                      ? "border-brand-red bg-primary-action text-foreground"
                      : "border-border-control bg-transparent text-transparent"
                  }`}
                >
                  <Check className="h-3 w-3 stroke-[2.75]" />
                </span>
              </label>
            );
          })}
        </div>

        <p
          id="register-role-note"
          className="mt-2 text-xs leading-relaxed text-subtle-foreground"
        >
          El rol elegido define tu tipo de cuenta y no puede modificarse después del registro.
        </p>

        {errors.rol && (
          <p
            id="register-role-error"
            role="alert"
            className="mt-1.5 text-[0.8125rem] font-medium text-danger-text"
          >
            {errors.rol.message}
          </p>
        )}
      </fieldset>

      {/* 2. Nombre y apellido */}
      <div className="grid grid-cols-1 gap-4 min-[390px]:grid-cols-2 min-[390px]:gap-3 sm:gap-4">
        <FormField id="nombre" label="Nombre" error={errors.nombre?.message}>
          <div className="relative flex items-center">
            <AppIcon
              icon={User}
              size="sm"
              className="pointer-events-none absolute left-3.5 text-subtle-foreground"
            />
            <Input
              {...register("nombre")}
              type="text"
              id="nombre"
              placeholder="Juan"
              autoComplete="given-name"
              hasError={Boolean(errors.nombre)}
              aria-describedby={getFieldDescribedBy("nombre", {
                hasError: Boolean(errors.nombre),
              })}
              disabled={isLoading}
              className="pl-11"
            />
          </div>
        </FormField>

        <FormField id="apellido" label="Apellido" error={errors.apellido?.message}>
          <div className="relative flex items-center">
            <AppIcon
              icon={User}
              size="sm"
              className="pointer-events-none absolute left-3.5 text-subtle-foreground"
            />
            <Input
              {...register("apellido")}
              type="text"
              id="apellido"
              placeholder="Pérez"
              autoComplete="family-name"
              hasError={Boolean(errors.apellido)}
              aria-describedby={getFieldDescribedBy("apellido", {
                hasError: Boolean(errors.apellido),
              })}
              disabled={isLoading}
              className="pl-11"
            />
          </div>
        </FormField>
      </div>

      {/* 3. Email */}
      <FormField id="email" label="Email" error={errors.email?.message}>
        <div className="relative flex items-center">
          <AppIcon
            icon={Mail}
            size="sm"
            className="pointer-events-none absolute left-3.5 text-subtle-foreground"
          />
          <Input
            {...register("email")}
            type="email"
            id="email"
            placeholder="tu@email.com"
            autoComplete="email"
            inputMode="email"
            hasError={Boolean(errors.email)}
            aria-describedby={getFieldDescribedBy("email", {
              hasError: Boolean(errors.email),
            })}
            disabled={isLoading}
            className="pl-11"
          />
        </div>
      </FormField>

      {/* 4. Contraseña y Confirmar contraseña */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField id="password" label="Contraseña" error={errors.password?.message}>
          <div className="relative flex items-center">
            <AppIcon
              icon={Lock}
              size="sm"
              className="pointer-events-none absolute left-3.5 text-subtle-foreground"
            />
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="••••••••"
              autoComplete="new-password"
              hasError={Boolean(errors.password)}
              aria-describedby={getFieldDescribedBy("password", {
                hasError: Boolean(errors.password),
              })}
              disabled={isLoading}
              className="pl-11 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={isLoading}
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              aria-pressed={showPassword}
              className="absolute right-0.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:opacity-50 sm:right-1 sm:min-h-10 sm:min-w-10"
            >
              <AppIcon icon={showPassword ? EyeOff : Eye} size="sm" />
            </button>
          </div>
        </FormField>

        <FormField
          id="confirmPassword"
          label="Confirmar contraseña"
          error={errors.confirmPassword?.message}
        >
          <div className="relative flex items-center">
            <AppIcon
              icon={Lock}
              size="sm"
              className="pointer-events-none absolute left-3.5 text-subtle-foreground"
            />
            <Input
              {...register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="••••••••"
              autoComplete="new-password"
              hasError={Boolean(errors.confirmPassword)}
              aria-describedby={getFieldDescribedBy("confirmPassword", {
                hasError: Boolean(errors.confirmPassword),
              })}
              disabled={isLoading}
              className="pl-11 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              disabled={isLoading}
              aria-label={
                showConfirmPassword
                  ? "Ocultar confirmación de contraseña"
                  : "Mostrar confirmación de contraseña"
              }
              aria-pressed={showConfirmPassword}
              className="absolute right-0.5 inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:opacity-50 sm:right-1 sm:min-h-10 sm:min-w-10"
            >
              <AppIcon icon={showConfirmPassword ? EyeOff : Eye} size="sm" />
            </button>
          </div>
        </FormField>
      </div>

      {/* 5. Aceptación de términos y condiciones */}
      <div>
        <label
          htmlFor="agreeTerms"
          className={`group flex min-h-11 cursor-pointer items-center gap-3 rounded-sm py-1 text-sm text-muted-foreground transition-colors hover:text-foreground ${
            isLoading ? "cursor-not-allowed opacity-60" : ""
          }`}
        >
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
            <input
              {...register("agreeTerms")}
              type="checkbox"
              id="agreeTerms"
              disabled={isLoading}
              aria-invalid={Boolean(errors.agreeTerms)}
              aria-describedby={errors.agreeTerms ? "register-terms-error" : undefined}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`flex h-5 w-5 items-center justify-center rounded-xs border transition-colors peer-checked:border-brand-red peer-checked:bg-primary-action peer-checked:[&_svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-focus-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-canvas ${
                errors.agreeTerms
                  ? "border-danger-text bg-canvas"
                  : "border-border-control bg-canvas group-hover:border-foreground/75"
              }`}
            >
              <Check className="h-3.5 w-3.5 stroke-[2.75] text-foreground opacity-0 transition-opacity" />
            </span>
          </span>
          <span className="leading-snug">
            Acepto los términos y condiciones de Arma tu pogo.
          </span>
        </label>
        {errors.agreeTerms && (
          <p
            id="register-terms-error"
            role="alert"
            className="mt-1 text-[0.8125rem] font-medium text-danger-text"
          >
            {errors.agreeTerms.message}
          </p>
        )}
      </div>

      {serverError && (
        <FormFeedback variant="error">
          <p>{serverError}</p>
        </FormFeedback>
      )}

      {/* 6. Botón principal */}
      <div className="!mt-2.5">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isLoading}
          loadingText="Creando cuenta..."
          rightIcon={isLoading ? undefined : <AppIcon icon={ArrowRight} size="sm" />}
          className="min-h-12 text-[0.9375rem] font-bold"
        >
          Crear cuenta
        </Button>
      </div>

      {/* 7. Enlace para iniciar sesión (sin separadores ornamentales) */}
      <div className="pt-3 text-center text-sm text-muted-foreground">
        <p className="leading-snug">¿Ya tenés cuenta?</p>
        <Link
          href="/auth/login"
          className="-mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-signal-red underline-offset-4 transition-colors hover:text-signal-red-hover hover:underline sm:min-h-10"
        >
          <span>Iniciá sesión</span>
          <AppIcon icon={ArrowRight} size="sm" />
        </Link>
      </div>
    </form>
  );
}
