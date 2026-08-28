import { Doctor } from "@/features/doctors/types";
import { useBookingFlow } from "../hooks/useBookingFlow";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { AppointmentSummary } from "./AppointmentSummary";
import { Confirmation } from "./Confirmation";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { bookAppointment } from "../api/client";
import { Loader2 } from "lucide-react";

interface BookingFlowProps {
  doctor: Doctor;
  onHome: () => void;
}

export function BookingFlow({ doctor, onHome }: BookingFlowProps) {
  const { state, selectDate, selectTime, setReason, completeBooking, goBack } = useBookingFlow();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!state.date || !state.time) return;
    setIsSubmitting(true);
    try {
      await bookAppointment(doctor.id, state.date, state.time, state.reason);
      completeBooking();
    } catch (e) {
      // Handle error visually in a real app
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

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

  return (
    <div className="flex flex-col h-full bg-white border border-stone-200">
      <div className="flex items-center gap-4 p-4 border-b border-stone-200 bg-stone-50">
        <Button variant="ghost" size="sm" onClick={state.step === "date" ? onHome : goBack} className="text-stone-600 hover:text-navy-900">
          <ArrowLeft className="size-4 mr-2" />
          {state.step === "date" ? "Back to Doctors" : "Back"}
        </Button>
        <div className="text-sm font-medium text-stone-600 ml-auto">
          Step {state.step === "date" ? 1 : state.step === "time" ? 2 : 3} of 3
        </div>
      </div>

      <div className="p-6 md:p-8 flex-1 overflow-y-auto">
        {state.step === "date" && (
          <DateSelector selectedDate={state.date} onSelect={selectDate} />
        )}
        
        {state.step === "time" && state.date && (
          <TimeSelector
            doctorId={doctor.id}
            date={state.date}
            selectedTime={state.time}
            onSelect={selectTime}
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

      {state.step === "summary" && (
        <div className="p-6 bg-stone-50 border-t border-stone-200 flex justify-end gap-4">
          <Button variant="outline" onClick={goBack} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 mr-2 animate-spin" />}
            Confirm Appointment
          </Button>
        </div>
      )}
    </div>
  );
}
