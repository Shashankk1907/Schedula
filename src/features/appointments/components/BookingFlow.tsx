"use client";

import type { Doctor } from "@/types/doctor";
import { useBookingFlow } from "../hooks/useBookingFlow";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { AppointmentSummary } from "./AppointmentSummary";
import { Confirmation } from "./Confirmation";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useState } from "react";
import { bookAppointment } from "../api/client";
import { format, parseISO } from "date-fns";

interface BookingFlowProps {
  doctor: Doctor;
  onHome: () => void;
}

const STEPS = ["date", "time", "summary"] as const;
type Step = (typeof STEPS)[number];

// ─────────────────────────────────────────────
// Step indicator: 01 DATE ── 02 TIME ── 03 REVIEW
// ─────────────────────────────────────────────
function StepIndicator({ current }: { current: Step }) {
  const labels: { key: Step; label: string }[] = [
    { key: "date", label: "Date" },
    { key: "time", label: "Time" },
    { key: "summary", label: "Review" },
  ];

  return (
    <nav aria-label="Booking steps">
      <ol className="flex items-center gap-0">
        {labels.map((step, i) => {
          const currentIndex = STEPS.indexOf(current);
          const isActive = step.key === current;
          const isDone = STEPS.indexOf(step.key) < currentIndex;

          return (
            <li key={step.key} className="flex items-center">
              <div className="flex flex-col items-center gap-0.5">
                <span
                  className={`text-xs tabular-nums font-semibold leading-none ${
                    isActive
                      ? "text-navy-900"
                      : isDone
                      ? "text-stone-400"
                      : "text-stone-300"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-current={isActive ? "step" : undefined}
                  className={`text-xs font-medium tracking-wide ${
                    isActive
                      ? "text-navy-900"
                      : isDone
                      ? "text-stone-400"
                      : "text-stone-300"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < labels.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`w-6 sm:w-10 h-px mx-2 mb-0.5 ${
                    isDone ? "bg-stone-300" : "bg-stone-200"
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// ─────────────────────────────────────────────
// Persistent appointment context strip
// ─────────────────────────────────────────────
function AppointmentContext({
  doctor,
  date,
  time,
}: {
  doctor: Doctor;
  date: string | null;
  time: string | null;
}) {
  return (
    <div className="px-4 sm:px-6 py-3 bg-stone-50 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className="grid size-7 place-items-center rounded-full bg-navy-900 text-xs font-semibold text-white shrink-0"
        >
          {doctor.initials}
        </span>
        <div>
          <p className="text-sm font-medium text-navy-900 leading-none">
            {doctor.name}
          </p>
          <p className="text-xs text-stone-500">{doctor.specialty}</p>
        </div>
      </div>
      {date && (
        <p className="text-xs font-medium text-stone-500 sm:text-right">
          {format(new Date(date + "T00:00:00"), "EEE, MMM d")}
          {time && <> · {format(parseISO(time), "h:mm a")}</>}
        </p>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Main BookingFlow
// ─────────────────────────────────────────────
export function BookingFlow({ doctor, onHome }: BookingFlowProps) {
  const { state, selectDate, selectTime, setReason, completeBooking, goBack } =
    useBookingFlow();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const handleConfirm = async () => {
    if (!state.date || !state.time) return;
    setIsSubmitting(true);
    setBookingError("");
    try {
      await bookAppointment(doctor.id, state.date, state.time, state.reason);
      completeBooking();
    } catch (err: unknown) {
      const error = err as Error;
      console.error("Booking error:", error);
      setBookingError(error.message || "Failed to book appointment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Confirmation screen — no shell chrome
  if (state.step === "success" && state.date && state.time) {
    return (
      <Confirmation
        doctor={doctor}
        date={state.date}
        time={state.time}
        onHome={onHome}
      />
    );
  }

  const backLabel = state.step === "date" ? "All doctors" : "Back";

  return (
    <div className="flex flex-col h-full bg-white border border-stone-200">
      {/* Top bar: back + steps */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-stone-100 bg-white">
        <Button
          variant="ghost"
          size="sm"
          onClick={state.step === "date" ? onHome : goBack}
          className="text-stone-500 hover:text-navy-900 -ml-2 shrink-0"
        >
          <ArrowLeft className="size-4 mr-1" aria-hidden="true" />
          {backLabel}
        </Button>
        <StepIndicator current={state.step as Step} />
      </div>

      {/* Appointment context strip (date + time step only) */}
      {state.step !== "date" && (
        <AppointmentContext
          doctor={doctor}
          date={state.date}
          time={state.step === "summary" ? state.time : null}
        />
      )}

      {/* Content */}
      <div className="px-4 sm:px-6 py-6 flex-1 overflow-y-auto">
        {state.step === "date" && (
          <DateSelector selectedDate={state.date} onSelect={selectDate} />
        )}

        {state.step === "time" && state.date && (
          <TimeSelector
            doctorId={doctor.id}
            date={state.date}
            selectedTime={state.time}
            onSelect={selectTime}
            onContinue={() => {
              if (state.time) selectTime(state.time);
            }}
          />
        )}

        {state.step === "summary" && state.date && state.time && (
          <AppointmentSummary
            doctor={doctor}
            date={state.date}
            time={state.time}
            reason={state.reason}
            onReasonChange={setReason}
          />
        )}
      </div>

      {/* Footer — summary only */}
      {state.step === "summary" && (
        <div className="px-4 sm:px-6 py-4 border-t border-stone-100 bg-stone-50">
          {bookingError && (
            <p role="alert" className="text-sm text-red-600 mb-3">
              {bookingError}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={goBack}
              disabled={isSubmitting}
            >
              Change time
            </Button>
            <Button onClick={handleConfirm} disabled={isSubmitting}>
              {isSubmitting && (
                <Loader2
                  className="size-4 mr-2 animate-spin"
                  aria-hidden="true"
                />
              )}
              {isSubmitting ? "Confirming…" : "Confirm appointment"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
