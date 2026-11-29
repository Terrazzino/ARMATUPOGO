/**
 * Página de registro
 * Server Component
 */

import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Crear cuenta - Arma tu pogo",
  description:
    "Conectá con la escena independiente y hacé que la próxima fecha suceda.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      variant="editorial"
      size="wide"
      mobileHeroDensity="compact"
      eyebrow="Sumate a la escena"
      title="Creá tu cuenta."
      mobileTitleAccent={{ prefix: "Creá tu", accent: "cuenta." }}
      subtitle="Conectá con la escena independiente y hacé que la próxima fecha suceda."
      editorialPanel={{
        heroImageSrc: "/branding/auth-register-hero.optimized.webp",
        heroImagePosition: "object-[46%_26%]",
        mobileHeroPosition: "object-[45%_18%]",
        kicker: "Rosario · Escena independiente",
        headlineLines: ["La escena"],
        accentText: "empieza con vos.",
      }}
    >
      <RegisterForm />
    </AuthShell>
  );
}
