// Canonical review domain contract
export interface Review {
  id: string;
  appointmentId: string;
  doctorId: string;
  patientId: string;
  rating: number;   // 1–5
  comment: string;
  createdAt: string; // ISO 8601
}
