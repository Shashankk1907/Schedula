// Canonical notification domain contract
export type NotificationType =
  | "booking"
  | "confirmation"
  | "reschedule"
  | "cancellation"
  | "reminder"
  | "missed"
  | "completed"
  | "prescription";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  appointmentId?: string;
  read: boolean;
  createdAt: string; // ISO 8601
}
