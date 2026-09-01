// Appointments feature re-exports from canonical types/
export type { Appointment, AppointmentStatus, AppointmentType } from "@/types/appointment";

export interface AvailableSlot {
  startsAt: string;
  durationMinutes: number;
  slotId?: string;
}
