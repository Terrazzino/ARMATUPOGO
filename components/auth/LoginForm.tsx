/**
 * Formulario de login
 * Client Component para interactividad
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { loginUser } from "@/app/actions/auth";
import { Button } from "@/components/shared/Button";
import {
  FormFeedback,
  FormField,
  getFieldDescribedBy,
  Input,
} from "@/components/shared/FormField";
import { AppIcon } from "@/components/shared/Icon";
import { loginSchema, type LoginInput } from "@/lib/validations/auth";

const loginResolver: Resolver<LoginInput> = async (values) => {
  const parsed = loginSchema.safeParse(values);
  if (parsed.success) {
    return { values: parsed.data, errors: {} };
  }

  const fieldErrors: FieldErrors<LoginInput> = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof LoginInput | undefined;
    if (field && !fieldErrors[field]) {
      fieldErrors[field] = { type: issue.code, message: issue.message };
    }
  }

  return { values: {}, errors: fieldErrors };
};

interface LoginFormProps {
  registered?: boolean;
  emailConfirmationPending?: boolean;
}

export function LoginForm({
  registered = false,
  emailConfirmationPending = false,
}: LoginFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: loginResolver,
  });

  async function onSubmit(data: LoginInput) {
    setIsLoading(true);
    setServerError(null);

    const result = await loginUser(data);

    if (result?.error) {
      setServerError(result.message);
      setIsLoading(false);
      return;
    }

    // Si no hay error, la acción redirige automáticamente
    router.push("/dashboard");
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {registered && !emailConfirmationPending && (
        <FormFeedback variant="success">
          <p>¡Registro exitoso! Ingresá con tu cuenta para empezar.</p>
        </FormFeedback>
      )}

      {emailConfirmationPending && (
        <FormFeedback variant="info">
          <p>
            Tu cuenta fue creada. Revisá tu correo y confirmá tu email antes de
            iniciar sesión.
          </p>
        </FormFeedback>
      )}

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
            autoComplete="current-password"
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
            className="absolute right-1 inline-flex min-h-10 min-w-10 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            <AppIcon icon={showPassword ? EyeOff : Eye} size="sm" />
          </button>
        </div>
      </FormField>

      {serverError && (
        <FormFeedback variant="error">
          <p>{serverError}</p>
        </FormFeedback>
      )}

      <div className="pt-1">
        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isLoading}
          loadingText="Iniciando sesión..."
          rightIcon={isLoading ? undefined : <AppIcon icon={ArrowRight} size="sm" />}
          className="min-h-12 text-[0.9375rem] font-bold"
        >
          Iniciar sesión
        </Button>
      </div>

      <div className="pt-4 text-center text-sm text-muted-foreground">
        <p className="leading-snug">¿Todavía no tenés cuenta?</p>
        <Link
          href="/auth/register"
          className="-mt-1 inline-flex min-h-10 items-center gap-1.5 font-semibold text-signal-red underline-offset-4 transition-colors hover:text-signal-red-hover hover:underline"
        >
          <span>Sumate al pogo</span>
          <AppIcon icon={ArrowRight} size="sm" />
        </Link>
      </div>
    </form>
  );
}
