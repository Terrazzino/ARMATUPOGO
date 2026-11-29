import type {
  InputHTMLAttributes,
  ReactNode,
  Ref,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  helpText?: string;
  error?: string;
  className?: string;
  children?: ReactNode;
}

export function getFieldDescribedBy(
  id: string,
  options: { hasHelp?: boolean; hasError?: boolean }
): string | undefined {
  const ids: string[] = [];
  if (options.hasHelp) ids.push(`${id}-help`);
  if (options.hasError) ids.push(`${id}-error`);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

export function FormField({
  id,
  label,
  required = false,
  helpText,
  error,
  className = "",
  children,
}: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="atp-label mb-1.5 block">
        {label}
        {required && (
          <span className="ml-0.5 text-signal-red" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {helpText && (
        <p id={`${id}-help`} className="mt-1 text-xs leading-relaxed text-subtle-foreground">
          {helpText}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-danger-text">
          {error}
        </p>
      )}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export function Input({ hasError = false, className = "", ref, ...props }: InputProps) {
  return (
    <input
      ref={ref}
      aria-invalid={hasError || undefined}
      className={`atp-field ${hasError ? "border-danger-text" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

export function Textarea({ hasError = false, className = "", ref, ...props }: TextareaProps) {
  return (
    <textarea
      ref={ref}
      aria-invalid={hasError || undefined}
      className={`atp-field ${hasError ? "border-danger-text" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  ref?: Ref<HTMLSelectElement>;
}

export function Select({ hasError = false, className = "", ref, ...props }: SelectProps) {
  return (
    <select
      ref={ref}
      aria-invalid={hasError || undefined}
      className={`atp-field ${hasError ? "border-danger-text" : ""} ${className}`.trim()}
      {...props}
    />
  );
}

export type FeedbackVariant = "error" | "success" | "warning" | "info" | "neutral";

const FEEDBACK_VARIANT_CLASSES: Record<FeedbackVariant, string> = {
  error: "atp-feedback-error",
  success: "atp-feedback-success",
  warning: "border-warning-border bg-warning-bg text-warning-text",
  info: "border-info-border bg-info-bg text-info-text",
  neutral: "",
};

export interface FormFeedbackProps {
  variant?: FeedbackVariant;
  className?: string;
  children?: ReactNode;
}

export function FormFeedback({
  variant = "neutral",
  className = "",
  children,
}: FormFeedbackProps) {
  const isError = variant === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`atp-feedback text-sm ${FEEDBACK_VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
