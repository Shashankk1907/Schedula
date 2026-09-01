"use client";

import { useState } from "react";
import { format, parseISO, isToday, addDays, startOfWeek } from "date-fns";
import { Button } from "@/components/ui/Button";
import { CalendarGrid } from "./CalendarGrid";
import { LayoutGrid, List, Loader2 } from "lucide-react";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import { DoctorAppointmentDetailsModal } from "./DoctorAppointmentDetailsModal";
import { useAppointments } from "../hooks/useAppointments";
import type { AppointmentStatus, Appointment } from "@/types/appointment";
import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";

type ViewMode = "list" | "grid";

const now = new Date();

const TABS: { label: string; value: AppointmentStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Missed", value: "missed" },
];

export function DoctorAppointmentsList() {
  const { doctor } = useDoctorAuth();
  const { appointments, status: fetchStatus, changeStatus } = useAppointments({
    doctorId: doctor?.id,
  });

  const [currentDate, setCurrentDate] = useState<Date>(now);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const handleStatusChange = async (id: string, newStatus: AppointmentStatus) => {
    await changeStatus(id, newStatus);
    if (selectedAppointment?.id === id) {
      setSelectedAppointment((prev) => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const filteredAppointments = appointments
    .filter((app) => statusFilter === "all" || app.status === statusFilter)
    .filter((app) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        app.patient?.name.toLowerCase().includes(q) ||
        app.reason.toLowerCase().includes(q)
      );
    })
    .filter((app) => {
      if (viewMode === "grid") return true;
      // In list mode, filter by selected week
      const appDate = parseISO(app.date);
      const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 });
      const weekEnd = addDays(weekStart, 6);
      weekEnd.setHours(23, 59, 59, 999);
      return appDate >= weekStart && appDate <= weekEnd;
    });

  const groupedByDate = filteredAppointments.reduce(
    (groups, app) => {
      const dateStr = app.date;
      if (!groups[dateStr]) groups[dateStr] = [];
      groups[dateStr].push(app);
      return groups;
    },
    {} as Record<string, Appointment[]>
  );

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => a.localeCompare(b));

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-semibold text-navy-900">Appointments</h1>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search patient or reason"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all w-full sm:w-64"
            />
            <svg
              className="absolute left-3 top-2.5 w-4 h-4 text-stone-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Week navigation (list mode only) */}
          {viewMode === "list" && (
            <div className="flex items-center gap-1 bg-white border border-stone-200 rounded-xl p-1 text-sm text-stone-700">
              <button
                onClick={() => setCurrentDate((prev) => addDays(prev, -7))}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
                aria-label="Previous week"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="px-2 font-medium">
                {format(startOfWeek(currentDate, { weekStartsOn: 0 }), "dd MMM")} –{" "}
                {format(addDays(startOfWeek(currentDate, { weekStartsOn: 0 }), 6), "dd MMM yyyy")}
              </span>
              <button
                onClick={() => setCurrentDate((prev) => addDays(prev, 7))}
                className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
                aria-label="Next week"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentDate(now)}
                className="ml-1 px-3 py-1.5 text-xs font-medium bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
              >
                Today
              </button>
            </div>
          )}

          {/* View Toggle */}
          <div className="flex bg-stone-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "list" ? "bg-white shadow-sm text-navy-900" : "text-stone-400 hover:text-stone-600"
              }`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === "grid" ? "bg-blue-600 shadow-sm text-white" : "text-stone-400 hover:text-stone-600"
              }`}
              aria-label="Calendar view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex overflow-x-auto gap-2 pb-4 mb-4 hide-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setStatusFilter(tab.value)}
            className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
              statusFilter === tab.value
                ? "bg-navy-900 text-white shadow-sm"
                : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {fetchStatus === "loading" && (
        <div className="flex items-center gap-3 justify-center py-16 text-stone-400">
          <Loader2 className="size-5 animate-spin" />
          <span className="text-sm">Loading appointments…</span>
        </div>
      )}

      {/* Error state */}
      {fetchStatus === "error" && (
        <div role="alert" className="px-5 py-4 border border-red-200 bg-red-50 text-red-700 text-sm rounded-xl">
          Couldn&apos;t load appointments. Please refresh.
        </div>
      )}

      {fetchStatus === "ready" && (
        viewMode === "grid" ? (
          <CalendarGrid
            currentDate={currentDate}
            appointments={filteredAppointments.map((a) => ({
              ...a,
              date: `${a.date}T${a.startTime}:00`,
              patientName: a.patient?.name ?? "Unknown",
              endDate: `${a.date}T${a.endTime}:00`,
            })) as unknown as []}
          />
        ) : (
          <div className="max-w-4xl space-y-12">
            {sortedDates.length === 0 ? (
              <div className="p-12 text-center text-stone-500 border border-dashed border-stone-200 rounded-xl">
                <p>No appointments found for the selected filters.</p>
              </div>
            ) : (
              sortedDates.map((dateStr) => {
                const dateObj = parseISO(dateStr);
                let dayLabel = format(dateObj, "EEEE, d MMMM");
                if (isToday(dateObj)) dayLabel = "TODAY · " + dayLabel;

                const dayAppointments = groupedByDate[dateStr].sort(
                  (a, b) => a.startTime.localeCompare(b.startTime)
                );

                return (
                  <div key={dateStr}>
                    <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-6">
                      {dayLabel}
                    </h3>
                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 md:before:ml-20 before:-translate-x-px before:h-full before:w-0.5 before:bg-stone-200">
                      {dayAppointments.map((app) => (
                        <div key={app.id} className="relative flex items-start">
                          <div className="w-20 shrink-0 text-right pr-6 hidden md:block pt-1">
                            <span className="text-sm font-medium text-stone-500">
                              {app.startTime}
                            </span>
                          </div>
                          <div className="absolute left-5 md:left-20 -ml-[5px] mt-2.5 h-2.5 w-2.5 rounded-full bg-white border-2 border-navy-900 z-10" />
                          <div className="pl-12 md:pl-6 flex-1">
                            <div className="bg-white border border-stone-200 rounded-xl p-5 shadow-sm hover:border-navy-200 transition-colors">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                                <div>
                                  <p className="font-serif text-lg text-navy-900">
                                    {app.patient?.name ?? "Unknown Patient"}
                                  </p>
                                  <p className="text-sm text-stone-500 mb-4">{app.reason}</p>
                                  <div className="flex items-center gap-3">
                                    <span className="text-xs font-medium text-stone-400 md:hidden">
                                      {app.startTime}
                                    </span>
                                    <AppointmentStatusBadge status={app.status} />
                                    <span className="text-xs text-stone-400 capitalize">
                                      {app.appointmentType}
                                    </span>
                                  </div>
                                </div>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-navy-900 w-full sm:w-auto shrink-0"
                                  onClick={() => setSelectedAppointment(app)}
                                >
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )
      )}

      {selectedAppointment && (
        <DoctorAppointmentDetailsModal
          appointment={selectedAppointment}
          isOpen={!!selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
