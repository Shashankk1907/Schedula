import type { Prescription } from "@/types/prescription";

export const prescriptions: Prescription[] = [
  {
    id: "rx-001",
    appointmentId: "apt-1001",
    patientId: "user-001",
    doctorId: "dr-001",
    issuedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    notes: "Take medications with food. Follow up in 4 weeks if symptoms persist.",
    medicines: [
      {
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        duration: "3 months",
      },
      {
        name: "Atorvastatin",
        dosage: "10mg",
        frequency: "Once at night",
        duration: "3 months",
      },
    ],
  },
];
