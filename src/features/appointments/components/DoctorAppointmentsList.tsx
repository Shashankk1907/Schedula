"use client";

import { useState } from "react";
import { format, parseISO, isToday, isFuture, isPast, isSameDay } from "date-fns";
import { Button } from "@/components/ui/Button";

type AppointmentStatus = "confirmed" | "pending" | "cancelled";

// Mock Data
const mockAppointments = [
  { id: "1", patientName: "John Doe", date: new Date().toISOString(), reason: "Annual Checkup", status: "confirmed" as AppointmentStatus },
  { id: "2", patientName: "Mary Smith", date: new Date(new Date().getTime() + 2 * 60 * 60 * 1000).toISOString(), reason: "Follow up", status: "pending" as AppointmentStatus },
  { id: "3", patientName: "Alice Johnson", date: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString(), reason: "Consultation", status: "confirmed" as AppointmentStatus },
  { id: "4", patientName: "Bob Brown", date: new Date(new Date().getTime() - 48 * 60 * 60 * 1000).toISOString(), reason: "Blood test results", status: "cancelled" as AppointmentStatus },
];

type TimeGroup = "today" | "upcoming" | "past";

export function DoctorAppointmentsList() {
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "all">("all");
  const [timeGroupFilter, setTimeGroupFilter] = useState<TimeGroup | "all">("all");

  const filteredAppointments = mockAppointments.filter(
    (app) => statusFilter === "all" || app.status === statusFilter
  ).filter((app) => {
    if (timeGroupFilter === "all") return true;
    const date = parseISO(app.date);
    if (timeGroupFilter === "today") return isToday(date);
    if (timeGroupFilter === "upcoming") return isFuture(date) && !isToday(date);
    if (timeGroupFilter === "past") return isPast(date) && !isToday(date);
    return true;
  });

  // Group by date
  const groupedByDate = filteredAppointments.reduce((groups, app) => {
    const dateStr = format(parseISO(app.date), "yyyy-MM-dd");
    if (!groups[dateStr]) groups[dateStr] = [];
    groups[dateStr].push(app);
    return groups;
  }, {} as Record<string, typeof mockAppointments>);

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => a.localeCompare(b));

  return (
    <div className="max-w-4xl">
      <div className="mb-10">
        <h1 className="text-3xl font-serif text-navy-900">Appointments</h1>
        <p className="text-sm text-stone-500 mt-2">Manage your patient visits and schedule.</p>
      </div>

      {/* Compact Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-6 border-b border-stone-200">
        <div className="flex bg-stone-100 p-1 rounded-lg">
          {(["all", "today", "upcoming", "past"] as const).map((group) => (
            <button
              key={group}
              onClick={() => setTimeGroupFilter(group)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                timeGroupFilter === group
                  ? "bg-white text-navy-900 shadow-sm"
                  : "text-stone-500 hover:text-navy-900"
              }`}
            >
              {group.charAt(0).toUpperCase() + group.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <span className="text-stone-400">Status:</span>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-white border border-stone-200 text-navy-900 text-sm rounded-lg focus:ring-navy-900 focus:border-navy-900 block p-1.5 pr-8"
          >
            <option value="all">All</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Agenda View */}
      <div className="space-y-12">
        {sortedDates.length === 0 ? (
          <div className="p-12 text-center text-stone-500 border border-dashed border-stone-200 rounded-xl">
            <p>No appointments found for the selected filters.</p>
          </div>
        ) : (
          sortedDates.map((dateStr) => {
            const dateObj = parseISO(dateStr);
            let dayLabel = format(dateObj, "EEEE, d MMMM");
            if (isToday(dateObj)) dayLabel = "TODAY · " + dayLabel;
            
            // sort chronologically within the day
            const dayAppointments = groupedByDate[dateStr].sort(
              (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
            );

            return (
              <div key={dateStr}>
                <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-6">{dayLabel}</h3>
                
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 md:before:ml-20 before:-translate-x-px before:h-full before:w-0.5 before:bg-stone-200">
                  {dayAppointments.map((app) => {
                    const timeStr = format(parseISO(app.date), "h:mm a");
                    return (
                      <div key={app.id} className="relative flex items-start">
                        <div className="w-20 shrink-0 text-right pr-6 hidden md:block pt-1">
                          <span className="text-sm font-medium text-stone-500">{timeStr}</span>
                        </div>
                        
                        {/* Timeline dot */}
                        <div className="absolute left-5 md:left-20 -ml-[5px] mt-2.5 h-2.5 w-2.5 rounded-full bg-white border-2 border-navy-900 z-10" />
                        
                        <div className="pl-12 md:pl-6 flex-1">
                          <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:border-navy-200 transition-colors">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                              <div>
                                <p className="font-serif text-lg text-navy-900">{app.patientName}</p>
                                <p className="text-sm text-stone-500 mb-4">{app.reason}</p>
                                <div className="flex items-center gap-3">
                                  <span className="text-xs font-medium text-stone-400 md:hidden">{timeStr}</span>
                                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    app.status === "confirmed" ? "bg-emerald-50 text-emerald-700" :
                                    app.status === "pending" ? "bg-amber-50 text-amber-700" :
                                    "bg-red-50 text-red-700"
                                  }`}>
                                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                  </span>
                                </div>
                              </div>
                              <Button variant="outline" size="sm" className="text-navy-900 w-full sm:w-auto">
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
