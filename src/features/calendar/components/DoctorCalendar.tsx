"use client";

import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { Appointment } from "@/types/appointment";
import { format } from "date-fns";
import type { EventDropArg } from "@fullcalendar/core";
import { Button } from "@/components/ui/Button";

interface DoctorCalendarProps {
  initialAppointments: Appointment[];
  onAppointmentReschedule?: (id: string, newDate: string, newTime: string) => Promise<void>;
}

export function DoctorCalendar({ initialAppointments, onAppointmentReschedule }: DoctorCalendarProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [view, setView] = useState("timeGridWeek");

  const handleEventDrop = async (dropInfo: EventDropArg) => {
    const { event } = dropInfo;
    const appointmentId = event.id;
    const newStart = event.start;

    if (!newStart) {
      dropInfo.revert();
      return;
    }

    const appt = appointments.find((a) => a.id === appointmentId);
    if (appt && ["completed", "cancelled", "missed"].includes(appt.status)) {
      dropInfo.revert();
      return;
    }

    const newDateStr = format(newStart, "yyyy-MM-dd");
    const newTimeStr = format(newStart, "HH:mm");

    // Conflict check
    const isConflict = appointments.some((a) => {
      if (a.id === appointmentId) return false;
      return a.date === newDateStr && a.startTime === newTimeStr;
    });

    if (isConflict) {
      alert("This time slot is already booked. Please choose another time.");
      dropInfo.revert();
      return;
    }

    // Local optimistic update
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === appointmentId ? { ...a, date: newDateStr, startTime: newTimeStr } : a
      )
    );

    if (onAppointmentReschedule) {
      try {
        await onAppointmentReschedule(appointmentId, newDateStr, newTimeStr);
      } catch {
        dropInfo.revert();
        return;
      }
    }

    alert(
      `Appointment rescheduled to ${format(
        newStart,
        "MMM d, yyyy 'at' h:mm a"
      )}. The patient has been notified.`
    );
  };

  const getEventColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "#059669"; // emerald-600
      case "upcoming":
        return "#2563eb"; // blue-600
      case "pending":
        return "#d97706"; // amber-600
      case "completed":
        return "#78716c"; // stone-500
      case "missed":
        return "#9333ea"; // purple-600
      case "cancelled":
        return "#dc2626"; // red-600
      default:
        return "#1e1b4b"; // navy-950
    }
  };

  // Convert appointments to FullCalendar events
  const events = appointments.map((appt) => {
    const startIso = `${appt.date}T${appt.startTime}:00`;
    const endIso = `${appt.date}T${appt.endTime || appt.startTime}:00`;

    return {
      id: appt.id,
      title: `${appt.patient?.name || "Patient"} - ${appt.reason}`,
      start: startIso,
      end: endIso,
      backgroundColor: getEventColor(appt.status),
      borderColor: getEventColor(appt.status),
      textColor: "#ffffff",
      extendedProps: {
        status: appt.status,
        patient: appt.patient,
        reason: appt.reason,
        room: appt.room,
        type: appt.appointmentType,
      },
    };
  });

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Button
            variant={view === "timeGridDay" ? "primary" : "outline"}
            size="sm"
            onClick={() => setView("timeGridDay")}
          >
            Day
          </Button>
          <Button
            variant={view === "timeGridWeek" ? "primary" : "outline"}
            size="sm"
            onClick={() => setView("timeGridWeek")}
          >
            Week
          </Button>
          <Button
            variant={view === "dayGridMonth" ? "primary" : "outline"}
            size="sm"
            onClick={() => setView("dayGridMonth")}
          >
            Month
          </Button>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-stone-600">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            <span>Confirmed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600" />
            <span>Pending</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
            <span>Upcoming</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-stone-500" />
            <span>Completed</span>
          </div>
        </div>
      </div>

      <div className="calendar-container">
        <FullCalendar
          key={view}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={view}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "",
          }}
          events={events}
          editable={true}
          droppable={true}
          eventDrop={handleEventDrop}
          slotMinTime="08:00:00"
          slotMaxTime="20:00:00"
          allDaySlot={false}
          slotDuration="00:30:00"
          height="auto"
          expandRows={true}
          nowIndicator={true}
        />
      </div>
    </div>
  );
}
