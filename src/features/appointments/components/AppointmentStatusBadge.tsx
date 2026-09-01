import { appointmentStatusConfig } from "@/lib/constants/appointment";
import type { AppointmentStatus } from "@/types/appointment";
import { cn } from "@/lib/utils/cn";

interface Props {
  status: AppointmentStatus;
  className?: string;
}

/**
 * AppointmentStatusBadge — uses the centralized status config.
 * No inline color conditions here. Lives in the appointments feature
 * because it is domain-specific (not a generic UI primitive).
 */
export function AppointmentStatusBadge({ status, className }: Props) {
  const config = appointmentStatusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium",
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}
