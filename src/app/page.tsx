"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { AppShell } from "@/components/layout/AppShell";
import { useDoctors } from "@/features/doctors/hooks/useDoctors";
import { DoctorList } from "@/features/doctors/components/DoctorList";
import { DoctorProfile } from "@/features/doctors/components/DoctorProfile";
import { BookingFlow } from "@/features/appointments/components/BookingFlow";
import { useState } from "react";

export default function Page() {
  const { user, isInitializing, login, logout } = useAuth();
  const { doctors, status: doctorsStatus } = useDoctors();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>();

  if (isInitializing) {
    return null; // Return null to prevent hydration mismatch while loading local state
  }

  if (!user) {
    return <LoginForm onLogin={login} />;
  }

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  return (
    <AppShell user={user} onLogout={logout}>
      {!selectedDoctor ? (
        <div className="animate-in fade-in duration-500">
          <div className="mb-8">
            <h1 className="text-3xl font-serif text-navy-900 mb-2">Find a Provider</h1>
            <p className="text-stone-600">Select a specialist below to view their availability and book an appointment.</p>
          </div>
          
          {doctorsStatus === "loading" && (
            <div className="flex justify-center p-12">
              <div className="text-stone-500">Loading providers...</div>
            </div>
          )}
          
          {doctorsStatus === "error" && (
            <div className="p-6 bg-red-50 text-red-800">
              Failed to load providers. Please refresh the page.
            </div>
          )}
          
          {doctorsStatus === "ready" && doctors.length === 0 && (
            <div className="p-12 text-center bg-white border border-stone-200">
              <p className="text-stone-600 font-medium">No providers available at this time.</p>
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
        <div className="grid lg:grid-cols-[minmax(0,1fr)_450px] gap-8 h-[calc(100vh-8rem)]">
          <div className="overflow-y-auto pr-4">
            <div className="mb-6 flex items-center justify-between">
              <h1 className="text-2xl font-serif text-navy-900">Provider Profile</h1>
            </div>
            <DoctorProfile doctor={selectedDoctor} />
          </div>
          
          <div className="h-full">
            <BookingFlow doctor={selectedDoctor} onHome={() => setSelectedDoctorId(undefined)} />
          </div>
        </div>
      )}
    </AppShell>
  );
}