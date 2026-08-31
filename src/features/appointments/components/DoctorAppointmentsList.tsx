"use client";

import { useState } from "react";
import { format, parseISO, isToday, isFuture, isPast, addHours, addDays, startOfWeek } from "date-fns";
import { Button } from "@/components/ui/Button";
import { CalendarGrid } from "./CalendarGrid";
import { LayoutGrid, List } from "lucide-react";

type AppointmentStatus = "confirmed" | "pending" | "cancelled";
type ViewMode = "list" | "grid";

// Helper to get dates relative to this week
const now = new Date();
const thisWeek = startOfWeek(now, { weekStartsOn: 0 });

// Extended Mock Data for Calendar View
const mockAppointments = [
  { 
    id: "1", 
    patientName: "John Doe", 
    date: addHours(addDays(thisWeek, 1), 9).toISOString(), // Mon 9 AM
    endDate: addHours(addDays(thisWeek, 1), 10.5).toISOString(), 
    reason: "Health Time", 
    status: "confirmed" as AppointmentStatus,
    color: "orange" as const,
    type: "video" as const
  },
  { 
    id: "2", 
    patientName: "Mary Smith", 
    date: addHours(addDays(thisWeek, 2), 14).toISOString(), // Tue 2 PM
    endDate: addHours(addDays(thisWeek, 2), 15).toISOString(),
    reason: "Care Calendar", 
    status: "pending" as AppointmentStatus,
    color: "green" as const,
    type: "in-person" as const
  },
  { 
    id: "3", 
    patientName: "Alice Johnson", 
    date: addHours(addDays(thisWeek, 3), 11).toISOString(), // Wed 11 AM
    endDate: addHours(addDays(thisWeek, 3), 12.5).toISOString(),
    reason: "Medi Book", 
    status: "confirmed" as AppointmentStatus,
    color: "blue" as const,
    type: "video" as const
  },
  { 
    id: "4", 
    patientName: "Bob Brown", 
    date: addHours(addDays(thisWeek, 4), 8).toISOString(), // Thu 8 AM
    endDate: addHours(addDays(thisWeek, 4), 11).toISOString(),
    reason: "Appoint Med", 
    status: "confirmed" as AppointmentStatus,
    color: "green" as const,
    type: "in-person" as const
  },
  { 
    id: "5", 
    patientName: "Sarah Connor", 
    date: addHours(addDays(thisWeek, 5), 9.5).toISOString(), // Fri 9:30 AM
    endDate: addHours(addDays(thisWeek, 5), 11).toISOString(),
    reason: "Health Slot", 
    status: "confirmed" as AppointmentStatus,
    color: "orange" as const,
    type: "video" as const
  },
  { 
    id: "6", 
    patientName: "James Bond", 
    date: addHours(addDays(thisWeek, 6), 11).toISOString(), // Sat 11 AM
    endDate: addHours(addDays(thisWeek, 6), 12.5).toISOString(),
    reason: "Clinic Clock", 
    status: "confirmed" as AppointmentStatus,
    color: "purple" as const,
    type: "in-person" as const
  },
  { 
    id: "7", 
    patientName: "Peter Parker", 
    date: addHours(addDays(thisWeek, 0), 10).toISOString(), // Sun 10 AM
    endDate: addHours(addDays(thisWeek, 0), 11.5).toISOString(),
    reason: "Med Sched", 
    status: "confirmed" as AppointmentStatus,
    color: "blue" as const,
    type: "video" as const
  },
];

type TimeGroup = "today" | "upcoming" | "past";

export function DoctorAppointmentsList() {
  const [currentDate, setCurrentDate] = useState<Date>(now);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "all">("all");
  const [timeGroupFilter, setTimeGroupFilter] = useState<TimeGroup | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAppointments = mockAppointments.filter(
    (app) => statusFilter === "all" || app.status === statusFilter
  ).filter((app) => {
    if (searchQuery && !app.patientName.toLowerCase().includes(searchQuery.toLowerCase()) && !app.reason.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (viewMode === "grid") return true; // Grid shows week, ignoring timeGroupFilter for now
    
    if (timeGroupFilter === "all") return true;
    const date = parseISO(app.date);
    if (timeGroupFilter === "today") return isToday(date);
    if (timeGroupFilter === "upcoming") return isFuture(date) && !isToday(date);
    if (timeGroupFilter === "past") return isPast(date) && !isToday(date);
    return true;
  });

  // Group by date for Agenda View
  const groupedByDate = filteredAppointments.reduce((groups, app) => {
    const dateStr = format(parseISO(app.date), "yyyy-MM-dd");
    if (!groups[dateStr]) groups[dateStr] = [];
    groups[dateStr].push(app);
    return groups;
  }, {} as Record<string, typeof mockAppointments>);

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => a.localeCompare(b));

  return (
    <div className="w-full">
      {/* Header aligned with design */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-navy-900">Appointments</h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-navy-900/20 focus:border-navy-900 transition-all w-full sm:w-64"
            />
            <svg className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Sort Dropdown */}
          <select className="bg-white border border-stone-200 text-stone-700 text-sm rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-navy-900/20">
            <option>Sort by Newest ↑↓</option>
            <option>Sort by Oldest ↑↓</option>
          </select>

          {/* Date Range Picker / Week Navigation */}
          <div className="flex items-center gap-1 bg-white border border-stone-200 rounded-xl p-1 text-sm text-stone-700">
            <button 
              onClick={() => setCurrentDate(prev => addDays(prev, -7))}
              className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <span className="px-2 font-medium">
              {format(startOfWeek(currentDate, { weekStartsOn: 0 }), "dd MMM yyyy")} - {format(addDays(startOfWeek(currentDate, { weekStartsOn: 0 }), 6), "dd MMM yyyy")}
            </span>
            <button 
              onClick={() => setCurrentDate(prev => addDays(prev, 7))}
              className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
            <button 
              onClick={() => setCurrentDate(now)}
              className="ml-1 px-3 py-1.5 text-xs font-medium bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors"
            >
              Today
            </button>
          </div>

          {/* View Toggle */}
          <div className="flex bg-stone-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-white shadow-sm text-navy-900" : "text-stone-400 hover:text-stone-600"}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-blue-600 shadow-sm text-white" : "text-stone-400 hover:text-stone-600"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        <CalendarGrid currentDate={currentDate} appointments={filteredAppointments} />
      ) : (
        /* Agenda View */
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
      )}
    </div>
  );
}

