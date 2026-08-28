import { useState } from "react";

export type BookingStep = "date" | "time" | "summary" | "success";

interface BookingState {
  step: BookingStep;
  date: string | null;
  time: string | null;
  reason: string;
}

export function useBookingFlow() {
  const [state, setState] = useState<BookingState>({
    step: "date",
    date: null,
    time: null,
    reason: "",
  });

  const selectDate = (date: string) => {
    setState((s) => ({ ...s, date, time: null, step: "time" }));
  };

  const selectTime = (time: string) => {
    setState((s) => ({ ...s, time, step: "summary" }));
  };

  const setReason = (reason: string) => {
    setState((s) => ({ ...s, reason }));
  };

  const completeBooking = () => {
    setState((s) => ({ ...s, step: "success" }));
  };

  const goBack = () => {
    setState((s) => {
      if (s.step === "time") return { ...s, step: "date" };
      if (s.step === "summary") return { ...s, step: "time" };
      return s;
    });
  };

  const resetFlow = () => {
    setState({ step: "date", date: null, time: null, reason: "" });
  };

  return { state, selectDate, selectTime, setReason, completeBooking, goBack, resetFlow };
}
