"use client";

import { useState } from "react";
import {
  format,
  addDays,
  startOfWeek,
  addWeeks,
  subWeeks,
  isSameDay,
} from "date-fns";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Loader2,
  Plus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Repeat,
  CalendarDays,
  X,
} from "lucide-react";
import { useAvailability } from "../hooks/useAvailability";
import { z } from "zod";

const timeSchema = z.string().regex(/^([0-1]?\d|2[0-3]):[0-5]\d$/, "Invalid time");

const WEEK_DAYS = [
  { id: 1, label: "Mo" },
  { id: 2, label: "Tu" },
  { id: 3, label: "We" },
  { id: 4, label: "Th" },
  { id: 5, label: "Fr" },
  { id: 6, label: "Sa" },
  { id: 0, label: "Su" },
];

interface Props {
  doctorId: string;
}

export function AvailabilitySection({ doctorId }: Props) {
  const [currentWeekStart, setCurrentWeekStart] = useState(
    startOfWeek(new Date(), { weekStartsOn: 1 })
  );
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<"recurring" | "single">("recurring");
  const [addDate, setAddDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { data, status, addSlot, addRecurring, removeSlot, removeRecurring } =
    useAvailability(doctorId);

  const daysOfWeek = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

  const toggleDay = (dayId: number) =>
    setSelectedDays((prev) =>
      prev.includes(dayId) ? prev.filter((id) => id !== dayId) : [...prev, dayId].sort()
    );

  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!timeSchema.safeParse(startTime).success || !timeSchema.safeParse(endTime).success) {
      setError("Please enter valid start and end times.");
      return;
    }
    if (startTime >= endTime) {
      setError("End time must be after start time.");
      return;
    }
    if (activeTab === "recurring" && selectedDays.length === 0) {
      setError("Please select at least one day.");
      return;
    }

    setIsSaving(true);
    try {
      if (activeTab === "single") {
        await addSlot({ date: addDate, startTime, endTime });
      } else {
        await addRecurring({
          daysOfWeek: selectedDays,
          startTime,
          endTime,
          startDate: format(new Date(), "yyyy-MM-dd"),
        });
      }
      setSuccess("Availability saved successfully.");
      setTimeout(() => {
        setSuccess("");
        setIsAdding(false);
      }, 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save availability.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-serif text-navy-900">Manage Availability</h3>
          <p className="text-sm text-stone-500 mt-1">
            Configure your standard working hours and date-specific exceptions.
          </p>
        </div>
        {!isAdding && (
          <Button onClick={() => setIsAdding(true)} className="bg-navy-900 text-white shrink-0">
            <Plus className="size-4 mr-2" />
            Add Slots
          </Button>
        )}
      </div>

      {/* Inline Add Availability Panel */}
      {isAdding && (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden animate-in slide-in-from-top-4 duration-300">
          <div className="p-6 sm:p-8">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-lg font-medium text-navy-900">Create New Slots</h4>
              <button
                onClick={() => setIsAdding(false)}
                className="text-stone-400 hover:text-stone-600 p-2 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>

            {error && (
              <div className="p-4 mb-6 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200 flex items-center">
                <span className="font-medium mr-2">Error:</span> {error}
              </div>
            )}
            {success && (
              <div className="p-4 mb-6 bg-emerald-50 text-emerald-700 text-sm rounded-xl border border-emerald-200 flex items-center">
                <span className="font-medium mr-2">Success:</span> {success}
              </div>
            )}

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left Column: Type Selection & Days/Dates */}
              <div className="flex-1 space-y-6">
                <div className="flex p-1 bg-stone-100 rounded-xl w-full max-w-sm">
                  <button
                    onClick={() => setActiveTab("recurring")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium rounded-lg transition-all ${
                      activeTab === "recurring"
                        ? "bg-white text-navy-900 shadow-sm"
                        : "text-stone-500 hover:text-navy-900"
                    }`}
                  >
                    <Repeat className="size-4" />
                    Weekly Rule
                  </button>
                  <button
                    onClick={() => setActiveTab("single")}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium rounded-lg transition-all ${
                      activeTab === "single"
                        ? "bg-white text-navy-900 shadow-sm"
                        : "text-stone-500 hover:text-navy-900"
                    }`}
                  >
                    <CalendarDays className="size-4" />
                    Specific Date
                  </button>
                </div>

                {activeTab === "recurring" ? (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-navy-900">
                      Select days of the week
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {WEEK_DAYS.map((day) => {
                        const isSelected = selectedDays.includes(day.id);
                        return (
                          <button
                            key={day.id}
                            onClick={() => toggleDay(day.id)}
                            className={`w-11 h-11 rounded-full text-sm font-medium transition-all duration-200 ${
                              isSelected
                                ? "bg-navy-900 text-white shadow-md shadow-navy-900/20 ring-2 ring-navy-900 ring-offset-2"
                                : "bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100 hover:border-stone-300"
                            }`}
                          >
                            {day.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-navy-900">
                      Choose a date
                    </label>
                    <Input
                      type="date"
                      value={addDate}
                      onChange={(e) => setAddDate(e.target.value)}
                      min={format(new Date(), "yyyy-MM-dd")}
                      className="bg-white border-stone-200 max-w-sm"
                    />
                  </div>
                )}
              </div>

              {/* Right Column: Time Selection */}
              <div className="flex-1 space-y-6">
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-navy-900">
                    Time Window
                  </label>
                  <div className="flex items-center gap-4 max-w-sm">
                    <div className="flex-1 relative group">
                      <Clock className="absolute left-3 top-2.5 w-4 h-4 text-stone-400 group-focus-within:text-navy-600 transition-colors" />
                      <Input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="pl-9 bg-white border-stone-200"
                      />
                    </div>
                    <span className="text-stone-400 font-medium text-sm">to</span>
                    <div className="flex-1 relative group">
                      <Clock className="absolute left-3 top-2.5 w-4 h-4 text-stone-400 group-focus-within:text-navy-600 transition-colors" />
                      <Input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="pl-9 bg-white border-stone-200"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2">
                    Bookable 30-minute slots will be generated within this window.
                  </p>
                </div>
                
                <div className="pt-2">
                   <div className="flex flex-wrap gap-2">
                      {[
                        { label: "9am – 5pm", start: "09:00", end: "17:00" },
                        { label: "Morning", start: "08:00", end: "12:00" },
                        { label: "Afternoon", start: "13:00", end: "18:00" },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => { setStartTime(preset.start); setEndTime(preset.end); }}
                          className="px-3 py-1.5 text-xs font-medium text-stone-600 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-md transition-colors"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 border-t border-stone-100 bg-stone-50/80 flex items-center justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsAdding(false)} className="text-stone-600 hover:bg-stone-200">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving || (activeTab === "recurring" && selectedDays.length === 0)}
              className="bg-navy-900 text-white min-w-[120px]"
            >
              {isSaving ? <Loader2 className="size-4 animate-spin" /> : "Save Slots"}
            </Button>
          </div>
        </div>
      )}

      {/* Calendar View */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        {/* Calendar Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 sm:p-6 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-navy-50 text-navy-600">
              <CalendarIcon className="size-5" />
            </div>
            <div>
              <h4 className="text-base font-semibold text-navy-900">
                {format(currentWeekStart, "MMMM yyyy")}
              </h4>
              <p className="text-xs text-stone-500 font-medium">
                Week of {format(currentWeekStart, "MMM d")} – {format(addDays(currentWeekStart, 6), "MMM d")}
              </p>
            </div>
          </div>
          <div className="flex items-center bg-stone-50 border border-stone-200 rounded-lg p-1 mt-4 sm:mt-0">
            <button
              className="px-3 py-1.5 text-stone-500 hover:bg-white hover:shadow-sm rounded-md transition-all"
              onClick={() => setCurrentWeekStart(subWeeks(currentWeekStart, 1))}
              aria-label="Previous week"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="w-px h-4 bg-stone-200 mx-1" />
            <button
              className="px-4 py-1.5 text-sm font-medium text-stone-700 hover:bg-white hover:shadow-sm rounded-md transition-all"
              onClick={() => setCurrentWeekStart(startOfWeek(new Date(), { weekStartsOn: 1 }))}
            >
              Today
            </button>
            <div className="w-px h-4 bg-stone-200 mx-1" />
            <button
              className="px-3 py-1.5 text-stone-500 hover:bg-white hover:shadow-sm rounded-md transition-all"
              onClick={() => setCurrentWeekStart(addWeeks(currentWeekStart, 1))}
              aria-label="Next week"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="divide-y divide-stone-100">
          {status === "loading" ? (
            <div className="flex justify-center py-16">
              <Loader2 className="size-8 animate-spin text-navy-200" />
            </div>
          ) : (
            daysOfWeek.map((day) => {
              const dateStr = format(day, "yyyy-MM-dd");
              const daySlots = data.slots.filter((s) => s.date === dateStr);
              const isCurrentDay = isSameDay(day, new Date());

              return (
                <div
                  key={dateStr}
                  className={`flex flex-col md:flex-row group transition-colors ${
                    isCurrentDay ? "bg-navy-50/30" : "hover:bg-stone-50/50"
                  }`}
                >
                  <div className="w-full md:w-48 p-5 md:p-6 shrink-0 md:border-r border-stone-100">
                    <div className="flex items-center gap-3">
                      <div
                        className={`text-3xl font-light tracking-tight ${
                          isCurrentDay ? "text-navy-900 font-medium" : "text-stone-400"
                        }`}
                      >
                        {format(day, "dd")}
                      </div>
                      <div>
                        <p
                          className={`text-xs font-bold uppercase tracking-widest ${
                            isCurrentDay ? "text-navy-600" : "text-stone-400"
                          }`}
                        >
                          {format(day, "EEEE")}
                        </p>
                        {isCurrentDay && (
                          <span className="inline-block mt-1 text-[10px] font-bold bg-navy-900 text-white px-2 py-0.5 rounded-full">
                            TODAY
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-5 md:p-6 min-h-[100px]">
                    {daySlots.length === 0 ? (
                      <div className="h-full flex items-center text-sm text-stone-400 italic">
                        No availability scheduled
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {daySlots.map((slot) => {
                          const isBooked = slot.status === "booked";
                          return (
                            <div
                              key={slot.id}
                              className={`group/slot relative flex items-center justify-between px-4 py-2.5 rounded-lg border text-sm transition-all ${
                                isBooked
                                  ? "bg-stone-50 border-stone-200 text-stone-500"
                                  : "bg-emerald-50 border-emerald-200 text-emerald-800 hover:border-emerald-300 hover:shadow-sm"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 font-medium">
                                <div className={`w-2 h-2 rounded-full ${isBooked ? "bg-stone-300" : "bg-emerald-400"}`} />
                                {slot.startTime} – {slot.endTime}
                              </div>
                              
                              {isBooked ? (
                                <span className="ml-4 text-xs font-bold uppercase tracking-wider text-stone-400">
                                  Booked
                                </span>
                              ) : (
                                <button
                                  onClick={() => removeSlot(slot.id)}
                                  className="ml-4 text-emerald-600/50 hover:text-red-500 opacity-0 group-hover/slot:opacity-100 transition-all"
                                  aria-label="Remove slot"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Active Recurring Rules Summary */}
      {data.recurring.length > 0 && (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-6">
          <h4 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-5">
            Active Weekly Rules
          </h4>
          <div className="grid gap-3">
            {data.recurring.map((rec) => {
              const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
              return (
                <div
                  key={rec.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-stone-100 bg-stone-50/50 hover:bg-stone-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="grid size-8 place-items-center rounded-full bg-navy-100 text-navy-700">
                      <Repeat className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-navy-900">
                        {rec.daysOfWeek.map((d) => dayNames[d]).join(", ")}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        {rec.startTime} – {rec.endTime}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeRecurring(rec.id)}
                    className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    aria-label="Remove recurring rule"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
