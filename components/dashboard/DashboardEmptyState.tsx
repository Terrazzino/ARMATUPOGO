import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/EmptyState";

interface DashboardEmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function DashboardEmptyState({
  icon,
  title,
  description,
  action,
}: DashboardEmptyStateProps) {
  return (
    <EmptyState
      visual={icon}
      title={title}
      description={description}
      action={action}
    />
  );
}
