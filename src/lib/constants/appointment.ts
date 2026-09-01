import type { AppointmentStatus } from "@/types/appointment";

// ─── Status display config ────────────────────────────────────────────────────
// Use this everywhere instead of inline if/switch chains on status.
export const appointmentStatusConfig: Record<
  AppointmentStatus,
  {
    label: string;
    color: string;       // Tailwind bg+text classes
    dotColor: string;    // for timeline dots
  }
> = {
  pending: {
    label: "Pending",
    color: "bg-amber-50 text-amber-700",
    dotColor: "bg-amber-400",
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-emerald-50 text-emerald-700",
    dotColor: "bg-emerald-400",
  },
  upcoming: {
    label: "Upcoming",
    color: "bg-blue-50 text-blue-700",
    dotColor: "bg-blue-400",
  },
  completed: {
    label: "Completed",
    color: "bg-stone-100 text-stone-700",
    dotColor: "bg-stone-400",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-50 text-red-700",
    dotColor: "bg-red-400",
  },
  missed: {
    label: "Missed",
    color: "bg-purple-50 text-purple-700",
    dotColor: "bg-purple-400",
  },
};

// ─── Action definitions ───────────────────────────────────────────────────────
export type AppointmentAction =
  | "confirm"
  | "decline"
  | "reschedule"
  | "cancel"
  | "mark_completed"
  | "mark_missed"
  | "view_details";

export interface AppointmentActionDef {
  action: AppointmentAction;
  label: string;
  variant: "primary" | "outline" | "danger" | "ghost";
}

/**
 * Derive available actions for an appointment based on its status and whether
 * the appointment time has passed. This is the SINGLE source of action rules —
 * no other file should contain this logic.
 */
export function getAppointmentActions(
  status: AppointmentStatus,
  isPast: boolean
): AppointmentActionDef[] {
  switch (status) {
    case "pending":
      return [
        { action: "confirm", label: "Confirm", variant: "primary" },
        { action: "decline", label: "Decline", variant: "danger" },
      ];
    case "confirmed":
    case "upcoming":
      if (isPast) {
        return [
          { action: "mark_completed", label: "Mark Completed", variant: "primary" },
          { action: "mark_missed", label: "Mark Missed", variant: "outline" },
        ];
      }
      return [
        { action: "reschedule", label: "Reschedule", variant: "outline" },
        { action: "cancel", label: "Cancel", variant: "danger" },
      ];
    case "completed":
      return [{ action: "view_details", label: "View Details", variant: "outline" }];
    case "cancelled":
    case "missed":
      return [{ action: "view_details", label: "View Details", variant: "ghost" }];
    default:
      return [];
  }
}

// ─── Valid status transitions ─────────────────────────────────────────────────
// Prevents contradictory actions across different screens.
export const appointmentTransitions: Record<AppointmentStatus, AppointmentStatus[]> = {
  pending:   ["confirmed", "cancelled"],
  confirmed: ["upcoming", "cancelled"],
  upcoming:  ["completed", "missed", "cancelled"],
  completed: [],
  cancelled: [],
  missed:    [],
};

export function isValidTransition(
  from: AppointmentStatus,
  to: AppointmentStatus
): boolean {
  return appointmentTransitions[from].includes(to);
}
