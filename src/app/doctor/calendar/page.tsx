"use client";

import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { useAppointments } from "@/features/appointments/hooks/useAppointments";
import { DoctorCalendar } from "@/features/calendar/components/DoctorCalendar";
import { Loader2 } from "lucide-react";

export default function DoctorCalendarPage() {
  const { doctor } = useDoctorAuth();
  const { appointments, status } = useAppointments({ doctorId: doctor?.id });

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-navy-900 mb-2">Calendar</h1>
        <p className="text-stone-500">Manage your schedule and appointments in real time.</p>
      </div>

      {status === "loading" ? (
        <div className="flex justify-center py-24 text-stone-400">
          <Loader2 className="size-8 animate-spin" />
        </div>
      ) : (
        <DoctorCalendar initialAppointments={appointments} />
      )}
    </div>
  );
}
