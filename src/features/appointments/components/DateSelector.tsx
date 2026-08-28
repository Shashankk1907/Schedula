"use client";

import { useState, useMemo } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isBefore,
  isAfter,
  isToday,
  isSameMonth,
  isSameDay,
  startOfToday,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DateSelectorProps {
  selectedDate: string | null;
  onSelect: (date: string) => void;
}

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// Booking window: today to 13 days from now (2 weeks)
const BOOKING_WINDOW_DAYS = 14;

export function DateSelector({ selectedDate, onSelect }: DateSelectorProps) {
  const today = startOfToday();
  const lastAvailable = addDays(today, BOOKING_WINDOW_DAYS - 1);

  const [viewMonth, setViewMonth] = useState(today);

  // Build the 6-row × 7-col calendar grid for the current view month
  const calendarDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(viewMonth));
    const end = endOfWeek(endOfMonth(viewMonth));
    const days: Date[] = [];
    let day = start;
    while (!isAfter(day, end)) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [viewMonth]);

  const canGoPrev = isAfter(startOfMonth(viewMonth), startOfMonth(today));
  const canGoNext = isBefore(startOfMonth(viewMonth), startOfMonth(lastAvailable));

  const selectedParsed = selectedDate
    ? new Date(selectedDate + "T00:00:00")
    : null;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-1">
          Select a date
        </p>
        <p className="font-serif text-lg text-navy-900">
          {selectedParsed
            ? format(selectedParsed, "EEEE, MMMM d")
            : "Choose an available date"}
        </p>
      </div>

      {/* Calendar */}
      <div className="border border-stone-200 bg-white select-none">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
          <button
            onClick={() => setViewMonth((m) => subMonths(m, 1))}
            disabled={!canGoPrev}
            aria-label="Previous month"
            className="p-1 rounded text-stone-400 hover:text-navy-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="text-sm font-medium text-navy-900 tabular-nums">
            {format(viewMonth, "MMMM yyyy")}
          </span>
          <button
            onClick={() => setViewMonth((m) => addMonths(m, 1))}
            disabled={!canGoNext}
            aria-label="Next month"
            className="p-1 rounded text-stone-400 hover:text-navy-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        {/* Weekday header row */}
        <div className="grid grid-cols-7 border-b border-stone-100">
          {WEEKDAY_LABELS.map((d) => (
            <div
              key={d}
              aria-hidden="true"
              className="py-2 text-center text-xs font-medium text-stone-400 uppercase tracking-wide"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Date grid */}
        <div
          className="grid grid-cols-7"
          role="grid"
          aria-label={`Calendar for ${format(viewMonth, "MMMM yyyy")}`}
        >
          {calendarDays.map((date, i) => {
            const isCurrentMonth = isSameMonth(date, viewMonth);
            const isPast = isBefore(date, today);
            const isBeyond = isAfter(date, lastAvailable);
            const isUnavailable = isPast || isBeyond || !isCurrentMonth;
            const isSelected = selectedParsed
              ? isSameDay(date, selectedParsed)
              : false;
            const isTodayDate = isToday(date);
            const dateStr = format(date, "yyyy-MM-dd");

            if (!isCurrentMonth) {
              return (
                <div
                  key={i}
                  role="gridcell"
                  aria-hidden="true"
                  className="h-10 w-full"
                />
              );
            }

            return (
              <div key={i} role="gridcell" className="flex items-center justify-center py-1">
                <button
                  onClick={() => !isUnavailable && onSelect(dateStr)}
                  disabled={isUnavailable}
                  aria-label={`${format(date, "EEEE, MMMM d")}${isTodayDate ? ", today" : ""}${isUnavailable ? ", unavailable" : ""}`}
                  aria-pressed={isSelected}
                  aria-disabled={isUnavailable}
                  className={`relative size-9 flex items-center justify-center text-sm font-medium rounded-full transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900 focus-visible:ring-offset-1 ${
                    isSelected
                      ? "bg-navy-900 text-white"
                      : isUnavailable
                      ? "text-stone-300 cursor-not-allowed"
                      : isTodayDate
                      ? "text-navy-900 ring-1 ring-navy-300"
                      : "text-navy-900 hover:bg-stone-100"
                  }`}
                >
                  {format(date, "d")}
                </button>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="px-4 py-2.5 border-t border-stone-100 flex items-center gap-4 text-xs text-stone-400">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full ring-1 ring-navy-300 bg-white inline-block" />
            Today
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-stone-200 inline-block" />
            Unavailable
          </span>
        </div>
      </div>
    </div>
  );
}
