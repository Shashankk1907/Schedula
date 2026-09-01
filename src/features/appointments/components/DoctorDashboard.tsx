"use client";

import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { format } from "date-fns";
import { useAppointments } from "../hooks/useAppointments";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import { Loader2, CalendarDays, User, ChevronRight, Video, MapPin } from "lucide-react";

export function DoctorDashboard() {
  const { doctor } = useDoctorAuth();
  const { appointments, status } = useAppointments({ doctorId: doctor?.id });

  const today = format(new Date(), "yyyy-MM-dd");
  const displayDate = format(new Date(), "EEEE, d MMMM");

  // Dashboard shows today's upcoming appointments only (not completed/cancelled/missed)
  const todayAppointments = appointments
    .filter((a) => a.date === today && !["completed", "cancelled", "missed"].includes(a.status))
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const nextAppointment = todayAppointments[0];
  const pendingCount = appointments.filter((a) => a.status === "pending").length;

  if (!doctor) return null;

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-navy-900 mb-1">
            Good morning, Dr. {doctor.name.replace(/^Dr\.\s*/i, "")}
          </h1>
          <p className="text-lg text-stone-500">{displayDate}</p>
          {status === "ready" && (
            <p className="text-sm font-medium text-stone-600 mt-4">
              {todayAppointments.length} upcoming today
              {pendingCount > 0 && ` · ${pendingCount} pending`}
            </p>
          )}
        </div>
        <Link href="/doctor/calendar">
          <Button className="gap-2">
            <CalendarDays className="size-4" />
            View Calendar
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Schedule */}
        <div className="lg:col-span-8">
          <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">
            Today&apos;s Upcoming Appointments
          </h2>

          {status === "loading" && (
            <div className="flex py-12 text-stone-400">
              <Loader2 className="size-6 animate-spin" />
            </div>
          )}

          {status === "error" && (
            <div role="alert" className="p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200">
              Couldn&apos;t load appointments. Please refresh.
            </div>
          )}

          {status === "ready" && todayAppointments.length === 0 && (
            <div className="p-8 border border-dashed border-stone-200 rounded-xl text-center text-stone-500">
              Your schedule is clear for today.
            </div>
          )}

          {status === "ready" && todayAppointments.length > 0 && (
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 md:before:ml-16 before:-translate-x-px before:h-full before:w-0.5 before:bg-stone-200">
              {todayAppointments.map((apt) => (
                <div key={apt.id} className="relative flex items-start">
                  <div className="w-16 shrink-0 text-right pr-6 hidden md:block pt-1">
                    <span className="text-sm font-medium text-stone-500">{apt.startTime}</span>
                  </div>
                  <div className="absolute left-5 md:left-16 -ml-[5px] mt-2.5 h-2.5 w-2.5 rounded-full bg-white border-2 border-navy-900 z-10" />
                  <div className="pl-12 md:pl-6 flex-1">
                    <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:border-navy-200 transition-colors">
                      <div className="flex flex-col sm:flex-row justify-between items-start mb-3 gap-3">
                        <div>
                          <p className="font-serif text-lg text-navy-900">
                            {apt.patient?.name ?? "Patient"}
                          </p>
                          <p className="text-sm text-stone-500">{apt.reason}</p>
                        </div>
                        <AppointmentStatusBadge status={apt.status} className="shrink-0" />
                      </div>
                      <div className="flex flex-wrap justify-between items-center mt-4 pt-4 border-t border-stone-100 gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-stone-400 md:hidden">{apt.startTime}</span>
                          {apt.appointmentType === "online" ? (
                            <Video className="size-3.5 text-stone-400" />
                          ) : (
                            <MapPin className="size-3.5 text-stone-400" />
                          )}
                          <span className="text-xs font-medium text-stone-400 capitalize">
                            {apt.appointmentType}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-stone-400 hover:text-navy-900" aria-label="Patient details">
                            <User className="size-4" />
                          </Button>
                          <Link href="/doctor/appointments">
                            <Button variant="outline" size="sm" className="h-8 py-1 px-3 text-xs text-navy-900 gap-1">
                              View details
                              <ChevronRight className="size-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Context */}
        <div className="lg:col-span-4 space-y-10">
          {/* Next Appointment */}
          {nextAppointment && (
            <div>
              <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Next Up</h2>
              <div className="bg-navy-950 rounded-xl p-5 text-white">
                <p className="text-navy-300 text-sm mb-1">{nextAppointment.startTime}</p>
                <p className="font-serif text-xl mb-1">{nextAppointment.patient?.name ?? "Patient"}</p>
                <p className="text-sm text-navy-200 mb-6">{nextAppointment.reason}</p>
                <Button variant="secondary" size="sm" className="w-full bg-white text-navy-900 hover:bg-stone-100">
                  View Patient
                </Button>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Quick Actions</h2>
            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden divide-y divide-stone-100 shadow-sm">
              <Link href="/doctor/profile" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors group">
                <span className="font-medium text-navy-900">My Profile</span>
                <span className="text-stone-300 group-hover:text-blue-600 transition-colors">→</span>
              </Link>
              <Link href="/doctor/appointments" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors group">
                <span className="font-medium text-navy-900">View All Appointments</span>
                <span className="text-stone-300 group-hover:text-blue-600 transition-colors">→</span>
              </Link>
              <Link href="/doctor/calendar" className="flex items-center justify-between p-4 hover:bg-stone-50 transition-colors group">
                <span className="font-medium text-navy-900">Calendar</span>
                <span className="text-stone-300 group-hover:text-blue-600 transition-colors">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
