import type { Review } from "@/types/review";

export const reviews: Review[] = [
  {
    id: "rev-001",
    appointmentId: "apt-1001",
    doctorId: "dr-001",
    patientId: "user-001",
    rating: 5,
    comment:
      "Dr. Rao was thorough, patient, and explained everything clearly. Felt very comfortable throughout the consultation.",
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
];
