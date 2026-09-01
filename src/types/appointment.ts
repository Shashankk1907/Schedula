// Canonical appointment domain contract — single source of truth
// All features must import from here; never duplicate these types.

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "upcoming"
  | "completed"
  | "cancelled"
  | "missed";

export type AppointmentType = "online" | "in-person";

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  availabilitySlotId: string;
  date: string;           // ISO 8601 date string "yyyy-MM-dd"
  startTime: string;      // "HH:mm"
  endTime: string;        // "HH:mm"
  appointmentType: AppointmentType;
  status: AppointmentStatus;
  reason: string;
  createdAt: string;      // ISO 8601
  updatedAt: string;      // ISO 8601

  // Denormalized for display (joined from patient/doctor data)
  patient?: {
    name: string;
    initials: string;
    age?: number;
    email?: string;
    phone?: string;
  };
  clinician?: string;
  specialty?: string;
  room?: string;
  prescriptionAvailable?: boolean;
}