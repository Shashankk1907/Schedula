export type AppointmentStatus = "confirmed" | "pending" | "cancelled";

export type Appointment = {
  id: string;
  doctorId: string;
  patientId: string;
  startsAt: string;
  durationMinutes: number;
  status: AppointmentStatus;
  reason: string;
};

export type AvailableSlot = {
  startsAt: string;
  durationMinutes: number;
};
