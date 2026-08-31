"use client";

import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { DoctorProfile } from "@/features/doctors/components/DoctorProfile";

export default function DoctorProfilePage() {
  const { doctor } = useDoctorAuth();

  if (!doctor) return null;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <DoctorProfile doctor={doctor} />
    </div>
  );
}
