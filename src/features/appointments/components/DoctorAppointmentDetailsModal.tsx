"use client";

import type { Appointment, AppointmentStatus } from "@/types/appointment";
import { Button } from "@/components/ui/Button";
import { format, parseISO } from "date-fns";
import { X, Calendar, Clock, MapPin, Video } from "lucide-react";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import { getAppointmentActions } from "@/lib/constants/appointment";
import { isPastAppointment } from "@/lib/utils/date";

interface Props {
  appointment: Appointment;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (id: string, newStatus: AppointmentStatus) => void;
}

export function DoctorAppointmentDetailsModal({ appointment, isOpen, onClose, onStatusChange }: Props) {
  if (!isOpen) return null;

  const isPast = isPastAppointment(appointment.date, appointment.endTime);
  // Actions are derived from centralized config — no inline conditions
  const actions = getAppointmentActions(appointment.status, isPast);

  const variantClass = (variant: string) => {
    switch (variant) {
      case "primary":   return "bg-navy-900 text-white hover:bg-navy-800";
      case "danger":    return "text-red-600 border border-red-200 hover:bg-red-50 hover:border-red-300 bg-white";
      case "outline":   return "text-navy-900 border border-stone-300 hover:bg-stone-100 bg-white";
      default:          return "text-stone-600 bg-stone-100 hover:bg-stone-200";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-100">
          <h2 className="text-xl font-serif text-navy-900">Appointment Details</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-navy-900 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Patient Info */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-lg shrink-0">
              {appointment.patient?.initials ?? "?"}
            </div>
            <div>
              <p className="font-medium text-navy-900 text-lg">
                {appointment.patient?.name ?? "Unknown Patient"}
              </p>
              {appointment.patient?.age && (
                <p className="text-sm text-stone-500">{appointment.patient.age} years old</p>
              )}
            </div>
            <div className="ml-auto">
              <AppointmentStatusBadge status={appointment.status} className="px-3 py-1 uppercase tracking-wider border" />
            </div>
          </div>

          {/* Date + Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1 p-3 bg-stone-50 rounded-xl">
              <div className="flex items-center gap-2 text-stone-500 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">Date</span>
              </div>
              <p className="font-medium text-navy-900">
                {format(parseISO(appointment.date), "MMM d, yyyy")}
              </p>
            </div>
            <div className="flex flex-col gap-1 p-3 bg-stone-50 rounded-xl">
              <div className="flex items-center gap-2 text-stone-500 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs font-medium uppercase tracking-wider">Time</span>
              </div>
              <p className="font-medium text-navy-900">
                {appointment.startTime} – {appointment.endTime}
              </p>
            </div>
          </div>

          {/* Reason + Type */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-1">
                Reason for Visit
              </p>
              <p className="text-navy-900">{appointment.reason}</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-1">
                Appointment Type
              </p>
              <div className="flex items-center gap-2 text-navy-900">
                {appointment.appointmentType === "online" ? (
                  <Video className="w-4 h-4" />
                ) : (
                  <MapPin className="w-4 h-4" />
                )}
                <span className="capitalize">{appointment.appointmentType}</span>
              </div>
            </div>
            {appointment.room && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-500 mb-1">Room</p>
                <p className="text-navy-900">{appointment.room}</p>
              </div>
            )}
          </div>
        </div>

        {/* Actions — derived from centralized getAppointmentActions, no scattered conditions */}
        <div className="p-6 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-3 justify-end">
          {actions.length === 0 && (
            <Button variant="outline" onClick={onClose} className="text-stone-600">
              Close
            </Button>
          )}
          {actions.map((actionDef) => (
            <button
              key={actionDef.action}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${variantClass(actionDef.variant)}`}
              onClick={() => {
                if (actionDef.action === "view_details") { onClose(); return; }
                if (actionDef.action === "reschedule") {
                  alert("To reschedule, drag and drop the appointment in the Calendar view.");
                  onClose();
                  return;
                }
                const statusMap: Partial<Record<typeof actionDef.action, AppointmentStatus>> = {
                  confirm: "confirmed",
                  decline: "cancelled",
                  cancel: "cancelled",
                  mark_completed: "completed",
                  mark_missed: "missed",
                };
                const newStatus = statusMap[actionDef.action];
                if (newStatus) onStatusChange(appointment.id, newStatus);
              }}
            >
              {actionDef.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
