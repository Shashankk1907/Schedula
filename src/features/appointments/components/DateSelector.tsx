import { useMemo } from "react";
import { format, addDays, startOfToday } from "date-fns";

interface DateSelectorProps {
  selectedDate: string | null;
  onSelect: (date: string) => void;
}

export function DateSelector({ selectedDate, onSelect }: DateSelectorProps) {
  const today = startOfToday();
  const availableDates = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => addDays(today, i));
  }, [today]);

  return (
    <div className="space-y-4">
      <h3 className="font-serif text-xl text-navy-900 border-b border-stone-200 pb-2">
        Select a Date
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {availableDates.map((date) => {
          const dateStr = format(date, "yyyy-MM-dd");
          const isSelected = selectedDate === dateStr;
          
          return (
            <button
              key={dateStr}
              onClick={() => onSelect(dateStr)}
              className={`flex flex-col items-center justify-center py-3 px-2 border rounded-full transition-colors ${
                isSelected
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "bg-white border-stone-200 hover:border-navy-900 hover:bg-stone-50 text-navy-900"
              }`}
            >
              <span className="text-xs uppercase tracking-wider mb-1 font-medium opacity-80">
                {format(date, "MMM")}
              </span>
              <span className="text-xl font-serif leading-none mb-1">
                {format(date, "d")}
              </span>
              <span className="text-xs font-medium opacity-80">
                {format(date, "EEE")}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
