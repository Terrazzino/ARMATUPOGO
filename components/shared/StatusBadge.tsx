import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  MinusCircle,
  type LucideIcon,
} from "lucide-react";
import { AppIcon } from "@/components/shared/Icon";

export type StatusTone = "success" | "info" | "warning" | "danger" | "neutral";

export interface StatusPresentation {
  label: string;
  tone: StatusTone;
  icon: LucideIcon;
}

const TONE_CLASSES: Record<StatusTone, string> = {
  success: "border-success-border bg-success-bg text-success-text",
  info: "border-info-border bg-info-bg text-info-text",
  warning: "border-warning-border bg-warning-bg text-warning-text",
  danger: "border-danger-border bg-danger-bg text-danger-text",
  neutral: "border-border-subtle bg-surface-elevated text-muted-foreground",
};

const STATUS_MAP: Record<string, StatusPresentation> = {
  // Eventos
  PUBLICADO: { label: "Publicado", tone: "success", icon: CheckCircle2 },
  "Fecha confirmada": { label: "Fecha confirmada", tone: "success", icon: CheckCircle2 },
  "Publicado · Próximo": { label: "Publicado · Próximo", tone: "success", icon: CheckCircle2 },
  "En curso": { label: "En curso", tone: "info", icon: Info },
  "Publicado · Finalizado": { label: "Publicado · Finalizado", tone: "neutral", icon: MinusCircle },
  Finalizado: { label: "Finalizado", tone: "neutral", icon: MinusCircle },
  "Evento iniciado": { label: "Evento iniciado", tone: "neutral", icon: MinusCircle },
  "Convocatoria completa": { label: "Convocatoria completa", tone: "neutral", icon: MinusCircle },
  "Evento cancelado": { label: "Evento cancelado", tone: "danger", icon: AlertCircle },

  // Postulaciones
  PENDIENTE: { label: "Postulación pendiente", tone: "warning", icon: Clock },
  "Postulación pendiente": { label: "Postulación pendiente", tone: "warning", icon: Clock },
  ACEPTADA: { label: "Aceptada", tone: "success", icon: CheckCircle2 },
  RECHAZADA: { label: "Rechazada", tone: "danger", icon: AlertCircle },
  Rechazada: { label: "Rechazada", tone: "danger", icon: AlertCircle },
  CANCELADA: { label: "Cancelada", tone: "neutral", icon: MinusCircle },
  Cancelada: { label: "Cancelada", tone: "neutral", icon: MinusCircle },

  // Contrataciones
  NEGOCIANDO: { label: "En negociación", tone: "info", icon: Info },
  "En negociación": { label: "En negociación", tone: "info", icon: Info },
  ACORDADO: { label: "Acuerdo confirmado", tone: "success", icon: CheckCircle2 },
  Confirmada: { label: "Confirmada", tone: "success", icon: CheckCircle2 },
  COMPLETADO: { label: "Finalizado", tone: "success", icon: CheckCircle2 },
  Completada: { label: "Completada", tone: "success", icon: CheckCircle2 },
  "Pendiente de finalización": { label: "Pendiente de finalización", tone: "warning", icon: Clock },
  CANCELADO: { label: "Cancelado", tone: "danger", icon: AlertCircle },
  Cancelado: { label: "Cancelado", tone: "danger", icon: AlertCircle },

  // Ofertas
  PROPUESTA: { label: "Oferta vigente", tone: "info", icon: Info },
  CONTRAOFERTADA: { label: "Contraofertada", tone: "neutral", icon: MinusCircle },

  // Oportunidad de músico en cartelera
  DISPONIBLE: { label: "Disponible", tone: "neutral", icon: Info },
  Disponible: { label: "Disponible", tone: "neutral", icon: Info },

  // Proyectos musicales
  Activo: { label: "Activo", tone: "success", icon: CheckCircle2 },
  Inactivo: { label: "Inactivo", tone: "neutral", icon: MinusCircle },
};

export function resolveStatusPresentation(status: string): StatusPresentation {
  return (
    STATUS_MAP[status] ?? {
      label: status,
      tone: "neutral",
      icon: MinusCircle,
    }
  );
}

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const { label, tone, icon } = resolveStatusPresentation(status);

  return (
    <span
      data-status-tone={tone}
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold leading-tight ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      <AppIcon icon={icon} size="sm" className="h-3.5 w-3.5" />
      <span>{label}</span>
    </span>
  );
}
