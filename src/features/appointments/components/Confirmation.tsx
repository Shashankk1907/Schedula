"use client";

import type { Doctor } from "@/types/doctor";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/Button";

interface ConfirmationProps {
  doctor: Doctor;
  date: string;
  time: string;
  onHome: () => void;
}

// Deterministic mock appointment ID based on doctor + date + time
function generateAppointmentId(
  doctorId: string,
  date: string,
  time: string
): string {
  const hash = (doctorId + date + time)
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return "SCH-" + String(10000 + (hash % 90000));
}

export function Confirmation({ doctor, date, time, onHome }: ConfirmationProps) {
  const appointmentId = generateAppointmentId(doctor.id, date, time);

  return (
    <div className="bg-white border border-stone-200 overflow-hidden">
      {/* Success band */}
      <div className="bg-navy-900 px-6 sm:px-8 py-8 text-white">
        <p className="text-xs font-medium uppercase tracking-widest text-navy-300 mb-3">
          Appointment confirmed
        </p>
        <h2 className="font-serif text-3xl leading-tight mb-2">
          Your visit is booked.
        </h2>
        <p className="text-navy-200 text-sm">
          A confirmation has been sent to your email.
        </p>
      </div>

      {/* Appointment details */}
      <div className="px-6 sm:px-8 py-6 border-b border-stone-100">
        <dl className="space-y-4 text-sm">
          <div className="flex justify-between items-start gap-4">
            <dt className="text-stone-400 shrink-0">Doctor</dt>
            <dd className="text-navy-900 text-right">
              <span className="font-serif">{doctor.name}</span>
              <br />
              <span className="text-stone-500">{doctor.specialty}</span>
            </dd>
          </div>
          <div className="flex justify-between items-start gap-4">
            <dt className="text-stone-400">Date</dt>
            <dd className="text-navy-900 text-right font-medium">
              {format(parseISO(date), "EEEE, MMMM d, yyyy")}
            </dd>
          </div>
          <div className="flex justify-between items-start gap-4">
            <dt className="text-stone-400">Time</dt>
            <dd className="text-navy-900 text-right font-medium">
              {format(parseISO(time), "h:mm a")} · 30 min
            </dd>
          </div>
          <div className="flex justify-between items-start gap-4">
            <dt className="text-stone-400">Location</dt>
            <dd className="text-navy-900 text-right">
              Main Clinic
              <br />
              <span className="text-stone-500">Room 204</span>
            </dd>
          </div>
          <div className="flex justify-between items-start gap-4 pt-4 border-t border-stone-100">
            <dt className="text-stone-400">Appointment ID</dt>
            <dd className="text-navy-900 font-medium tabular-nums tracking-wide">
              {appointmentId}
            </dd>
          </div>
        </dl>
      </div>

      {/* Actions */}
      <div className="px-6 sm:px-8 py-6 flex flex-col sm:flex-row gap-3">
        <Button onClick={onHome} variant="outline" size="sm">
          Find another doctor
        </Button>
      </div>
    </div>
  );
}
