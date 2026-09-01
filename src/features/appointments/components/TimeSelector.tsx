"use client";

import { useEffect, useRef, useState } from "react";
import { format, parseISO } from "date-fns";
import { getAvailableSlots } from "../api/client";
import { AvailableSlot } from "../types";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface TimeSelectorProps {
  doctorId: string;
  date: string;
  selectedTime: string | null;
  onSelect: (time: string) => void;
  onContinue: () => void;
}

export function TimeSelector({
  doctorId,
  date,
  selectedTime,
  onSelect,
  onContinue,
}: TimeSelectorProps) {
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const requestKey = useRef("");

  useEffect(() => {
    const key = `${doctorId}-${date}`;
    requestKey.current = key;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus("loading");

    getAvailableSlots(doctorId, date)
      .then((data) => {
        if (requestKey.current === key) {
          setSlots(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (requestKey.current === key) setStatus("error");
      });
  }, [doctorId, date]);

  const formattedDate = format(parseISO(date), "EEEE, MMMM d");

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-14 text-stone-400">
        <Loader2 className="size-5 animate-spin mb-3 text-navy-400" aria-hidden="true" />
        <p className="text-sm">Finding available times…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div role="alert" className="px-5 py-4 border border-red-200 bg-red-50 text-red-700 text-sm">
        We couldn&apos;t load times for this date. Please go back and try again.
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-navy-900 font-medium">No times available on {formattedDate}.</p>
        <p className="text-sm text-stone-500 mt-1">Please go back and select a different date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-1">
          Available times
        </p>
        <p className="font-serif text-lg text-navy-900">{formattedDate}</p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Available appointment times"
      >
        {slots.map((slot) => {
          const isSelected = selectedTime === slot.startsAt;
          const timeLabel = format(parseISO(slot.startsAt), "h:mm a");

          return (
            <button
              key={slot.startsAt}
              onClick={() => onSelect(slot.startsAt)}
              aria-pressed={isSelected}
              aria-label={`${timeLabel}, 30-minute appointment`}
              className={`py-2.5 px-5 rounded-full text-sm font-medium border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900 focus-visible:ring-offset-1 ${
                isSelected
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "bg-white border-stone-200 hover:border-navy-900 text-navy-900"
              }`}
            >
              {timeLabel}
            </button>
          );
        })}
      </div>

      {selectedTime && (
        <div className="pt-4 border-t border-stone-100 space-y-3">
          <p className="text-sm text-stone-500">
            {format(parseISO(selectedTime), "h:mm a")} · 30-minute consultation selected
          </p>
          <Button onClick={onContinue} size="md">
            Continue to review →
          </Button>
        </div>
      )}
    </div>
  );
}
