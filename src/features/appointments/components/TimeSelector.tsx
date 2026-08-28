import { useEffect, useState } from "react";
import { format, parseISO } from "date-fns";
import { getAvailableSlots } from "../api/client";
import { AvailableSlot } from "../types";
import { Loader2 } from "lucide-react";

interface TimeSelectorProps {
  doctorId: string;
  date: string;
  selectedTime: string | null;
  onSelect: (time: string) => void;
}

export function TimeSelector({ doctorId, date, selectedTime, onSelect }: TimeSelectorProps) {
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let ignore = false;
    getAvailableSlots(doctorId, date)
      .then((data) => {
        if (!ignore) {
          setSlots(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
      
    return () => { ignore = true; };
  }, [doctorId, date]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-stone-500">
        <Loader2 className="size-6 animate-spin mb-3 text-navy-500" />
        <p className="text-sm">Finding available times...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="p-6 bg-red-50 border border-red-100 text-red-800 text-sm">
        We couldn&apos;t load the available times for this date. Please try again.
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="p-8 text-center bg-stone-50 border border-stone-200">
        <p className="text-stone-600 font-medium">No available times on this date.</p>
        <p className="text-sm text-stone-500 mt-1">Please select another date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-serif text-xl text-navy-900 border-b border-stone-200 pb-2 flex items-center justify-between">
        <span>Available Times</span>
        <span className="text-sm font-sans font-medium text-stone-500">
          {format(parseISO(date), "EEEE, MMMM d")}
        </span>
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {slots.map((slot) => {
          const isSelected = selectedTime === slot.startsAt;
          return (
            <button
              key={slot.startsAt}
              onClick={() => onSelect(slot.startsAt)}
              className={`py-2.5 px-4 rounded-full text-sm font-medium border transition-colors ${
                isSelected
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "bg-white border-stone-200 hover:border-navy-900 text-navy-900"
              }`}
            >
              {format(parseISO(slot.startsAt), "h:mm a")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
