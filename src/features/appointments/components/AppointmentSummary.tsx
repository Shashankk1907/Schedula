"use client";

import type { Doctor } from "@/types/doctor";
import { format, parseISO } from "date-fns";

interface AppointmentSummaryProps {
  doctor: Doctor;
  date: string;
  time: string;
  reason: string;
  onReasonChange: (val: string) => void;
}

function SummaryRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-4 flex flex-col sm:flex-row sm:gap-8 border-b border-stone-100 last:border-0">
      <dt className="w-28 shrink-0 text-xs font-medium uppercase tracking-widest text-stone-400 pt-0.5 mb-1 sm:mb-0">
        {label}
      </dt>
      <dd className="text-navy-900 text-sm leading-snug">{children}</dd>
    </div>
  );
}

export function AppointmentSummary({
  doctor,
  date,
  time,
  reason,
  onReasonChange,
}: AppointmentSummaryProps) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-1">
          Review your appointment
        </p>
        <p className="text-navy-900 font-serif text-lg">
          Confirm the details before we book your visit.
        </p>
      </div>

      {/* Appointment record */}
      <div className="border border-stone-200 bg-white px-5">
        <dl>
          <SummaryRow label="Doctor">
            <span className="font-serif text-base">{doctor.name}</span>
            <br />
            <span className="text-stone-500">{doctor.specialty}</span>
          </SummaryRow>

          <SummaryRow label="Date">
            {format(parseISO(date), "EEEE, MMMM d, yyyy")}
          </SummaryRow>

          <SummaryRow label="Time">
            {format(parseISO(time), "h:mm a")}
            <span className="text-stone-500"> · 30 minutes</span>
          </SummaryRow>

          <SummaryRow label="Visit type">
            In-person consultation
          </SummaryRow>

          <SummaryRow label="Location">
            Main Clinic
            <br />
            <span className="text-stone-500">Room 204</span>
          </SummaryRow>
        </dl>
      </div>

      {/* Reason for visit */}
      <div>
        <label
          htmlFor="reason"
          className="block text-xs font-medium uppercase tracking-widest text-stone-400 mb-2"
        >
          Reason for visit{" "}
          <span className="normal-case tracking-normal font-normal text-stone-400">
            (optional)
          </span>
        </label>
        <textarea
          id="reason"
          rows={3}
          className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-stone-300 focus:border-navy-900 focus:outline-none focus:ring-0 transition-colors resize-none"
          placeholder="Briefly describe what you'd like to discuss…"
          value={reason}
          onChange={(e) => onReasonChange(e.target.value)}
        />
      </div>
    </div>
  );
}
