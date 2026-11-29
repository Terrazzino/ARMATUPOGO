/**
 * Página de login
 * Server Component
 */

import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

interface LoginPageProps {
  searchParams: Promise<{ registered?: string; confirmation?: string }>;
}

export const metadata = {
  title: "Iniciar sesión - Arma tu pogo",
  description: "Ingresá a tu cuenta de Arma tu pogo para seguir moviendo la escena.",
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const registered = params?.registered === "true";
  const emailConfirmationPending = params?.confirmation === "pending";

  return (
    <AuthShell
      variant="editorial"
      eyebrow="Acceso a la escena"
      title="Volvé al pogo."
      mobileTitleAccent={{ prefix: "Volvé al", accent: "pogo." }}
      subtitle="Ingresá a tu cuenta para seguir moviendo la escena."
      editorialPanel={{
        heroImageSrc: "/branding/auth-login-hero.optimized.webp",
        heroImagePosition: "object-[58%_30%]",
        kicker: "Rosario · Escena independiente",
        headlineLines: ["La escena", "no se detiene."],
        accentText: "Volvé al pogo.",
      }}
    >
      <LoginForm
        registered={registered}
        emailConfirmationPending={emailConfirmationPending}
      />
    </AuthShell>
  );
}
