"use client";

import { useDoctorAuth } from "../../auth/hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { format } from "date-fns";
import { useState, useEffect } from "react";
import { AvailableSlot } from "@/features/appointments/types";
import { Loader2 } from "lucide-react";

type ScheduleItem = 
  | { type: "appointment"; id: string; time: string; patientName: string; reason: string; status: "confirmed" | "pending" }
  | { type: "available"; time: string; duration: number };

export function DoctorDashboard() {
  const { doctor } = useDoctorAuth();
  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const todayStr = format(new Date(), "yyyy-MM-dd");
  const displayDate = format(new Date(), "EEEE, d MMMM");

  // Mock appointments for today
  const mockAppointments = [
    { type: "appointment" as const, id: "1", time: "09:30", patientName: "John Doe", reason: "Annual Checkup", status: "confirmed" as const },
    { type: "appointment" as const, id: "2", time: "11:00", patientName: "Mary Smith", reason: "Follow up", status: "pending" as const },
  ];

  useEffect(() => {
    if (!doctor) return;
    const fetchSlots = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/slots?doctorId=${doctor.id}&date=${todayStr}`);
        const data = await res.json();
        setAvailableSlots(data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSlots();
  }, [doctor, todayStr]);

  if (!doctor) return null;

  // Combine and sort schedule
  const schedule: ScheduleItem[] = [
    ...mockAppointments,
    ...availableSlots.map(s => ({
      type: "available" as const,
      time: s.startsAt.substring(11, 16),
      duration: s.durationMinutes
    }))
  ].sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-serif text-navy-900 mb-1">Good morning, Dr. {doctor.name.replace("Dr. ", "")}</h1>
        <p className="text-lg text-stone-500">{displayDate}</p>
        <p className="text-sm font-medium text-stone-600 mt-4">
          2 appointments today · 1 pending
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Schedule */}
        <div className="lg:col-span-8">
          <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">Today&apos;s Schedule</h2>
          
          {isLoading ? (
            <div className="flex py-12 text-stone-400">
              <Loader2 className="size-6 animate-spin" />
            </div>
          ) : schedule.length === 0 ? (
            <div className="p-8 border border-dashed border-stone-200 rounded-xl text-center text-stone-500">
              Your schedule is empty for today.
            </div>
          ) : (
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 md:before:ml-16 before:-translate-x-px before:h-full before:w-0.5 before:bg-stone-200">
              {schedule.map((item, index) => (
                <div key={`${item.type}-${item.time}-${index}`} className="relative flex items-start">
                  <div className="w-16 shrink-0 text-right pr-6 hidden md:block pt-1">
                    <span className="text-sm font-medium text-stone-500">{item.time}</span>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-5 md:left-16 -ml-[5px] mt-2.5 h-2.5 w-2.5 rounded-full bg-white border-2 border-navy-900 z-10" />
                  
                  <div className="pl-12 md:pl-6 flex-1">
                    {item.type === "appointment" ? (
                      <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:border-navy-200 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-serif text-lg text-navy-900">{item.patientName}</p>
                            <p className="text-sm text-stone-500">{item.reason}</p>
                          </div>
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.status === "confirmed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                          }`}>
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-stone-100">
                          <span className="text-xs font-medium text-stone-400 md:hidden">{item.time}</span>
                          <span className="text-xs font-medium text-stone-400 hidden md:inline-block">Scheduled</span>
                          <Button variant="ghost" size="sm" className="h-auto py-1 px-3 text-xs text-navy-900">
                            View details
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-2.5 px-4 rounded-lg bg-stone-50 border border-stone-100 flex items-center justify-between">
                        <span className="text-sm font-medium text-stone-500">Available</span>
                        <span className="text-xs text-stone-400">{item.duration}m</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Context */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* Next Appointment */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-4">Next Up</h2>
            <div className="bg-navy-950 rounded-xl p-5 text-white">
              <p className="text-navy-300 text-sm mb-1">09:30 AM</p>
              <p className="font-serif text-xl mb-1">John Doe</p>
              <p className="text-sm text-navy-200 mb-6">Annual Checkup</p>
              <Button variant="secondary" size="sm" className="w-full bg-white text-navy-900 hover:bg-stone-100">
                View Patient
              </Button>
            </div>
          </div>

          {/* Availability Summary */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold tracking-widest text-stone-400 uppercase">Today&apos;s Availability</h2>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-5">
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">Morning</span>
                  <span className="font-medium text-navy-900">09:00 — 12:00</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-stone-500">Afternoon</span>
                  <span className="font-medium text-navy-900">13:00 — 17:00</span>
                </div>
              </div>
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-sm text-stone-500">{availableSlots.length} available slots</span>
                <Link href="/doctor/profile">
                  <Button variant="outline" size="sm" className="h-8">
                    Manage
                  </Button>
                </Link>
              </div>
            </div>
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
            </div>
          </div>
        </div>

        </div>
      </div>
    </div>
  );
}
