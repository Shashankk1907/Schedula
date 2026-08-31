"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { AppShell } from "@/components/layout/AppShell";
import { useDoctors } from "@/features/doctors/hooks/useDoctors";
import { DoctorList } from "@/features/doctors/components/DoctorList";
import { DoctorProfile } from "@/features/doctors/components/DoctorProfile";
import { BookingFlow } from "@/features/appointments/components/BookingFlow";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function Page() {
  const { user, isInitializing, login, logout } = useAuth();
  const { doctors, status: doctorsStatus } = useDoctors();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>();

  // Prevent hydration mismatch while loading local auth state
  if (isInitializing) {
    return null;
  }

  if (!user) {
    return <LoginForm onLogin={login} />;
  }

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  return (
    <AppShell user={user} onLogout={logout}>
      {!selectedDoctor ? (
        // Doctor discovery view
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-serif text-navy-900 mb-2">Find a doctor</h1>
            <p className="text-stone-500">
              Select a doctor below to view their profile and book an appointment.
            </p>
          </div>

          {doctorsStatus === "loading" && (
            <div className="flex items-center gap-3 justify-center py-16 text-stone-400">
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              <span className="text-sm">Loading doctors…</span>
            </div>
          )}

          {doctorsStatus === "error" && (
            <div
              role="alert"
              className="px-5 py-4 border border-red-200 bg-red-50 text-red-700 text-sm"
            >
              We couldn&apos;t load the doctor list. Please refresh the page.
            </div>
          )}

          {doctorsStatus === "ready" && doctors.length === 0 && (
            <div className="py-16 text-center border border-stone-200 bg-white">
              <p className="text-navy-900 font-medium">No doctors available right now.</p>
              <p className="text-sm text-stone-500 mt-1">Please check back later.</p>
            </div>
          )}

          {doctorsStatus === "ready" && doctors.length > 0 && (
            <DoctorList
              doctors={doctors}
              selectedDoctorId={selectedDoctorId}
              onSelect={setSelectedDoctorId}
            />
          )}
        </div>
      ) : (
        // Doctor profile + booking flow split view
        <div className="grid lg:grid-cols-[minmax(0,1fr)_440px] gap-8 min-h-[calc(100vh-8rem)]">
          <div className="overflow-y-auto">
            <div className="mb-4">
              <button
                onClick={() => setSelectedDoctorId(undefined)}
                className="text-sm text-stone-500 hover:text-navy-900 transition-colors mb-6 flex items-center gap-1"
              >
                ← All doctors
              </button>
              <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-1">
                Doctor profile
              </p>
            </div>
            <DoctorProfile doctor={selectedDoctor} />
          </div>

          <div>
            <BookingFlow
              doctor={selectedDoctor}
              onHome={() => setSelectedDoctorId(undefined)}
            />
          </div>
        </div>
      )}
    </AppShell>
  );
}