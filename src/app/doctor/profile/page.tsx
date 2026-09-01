"use client";

import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { DoctorSettings } from "@/features/doctors/components/DoctorSettings";
import { AvailabilitySection } from "@/features/availability/components/AvailabilitySection";

export default function DoctorProfilePage() {
  const { doctor } = useDoctorAuth();

  if (!doctor) return null;

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div>
        <h1 className="text-3xl font-serif text-navy-900 mb-2">Profile & Settings</h1>
        <p className="text-sm text-stone-500">
          Manage your personal details and consultation settings.
        </p>
      </div>

      <DoctorSettings doctor={doctor} />
      
      <div className="pt-8 border-t border-stone-200">
        <AvailabilitySection doctorId={doctor.id} />
      </div>
    </div>
  );
}

