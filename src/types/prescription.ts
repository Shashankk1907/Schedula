// Canonical prescription domain contract
export interface Prescription {
  id: string;
  appointmentId: string;
  patientId: string;
  doctorId: string;
  issuedAt: string; // ISO 8601
  notes: string;
  medicines: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }[];
}
