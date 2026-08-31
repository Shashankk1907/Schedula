"use client";

import { useState, useEffect } from "react";
import { useDoctorAuth } from "../../auth/hooks/useDoctorAuth";
import { format, parseISO, isBefore, startOfDay, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from "date-fns";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader2, Plus, Trash2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AvailableSlot } from "@/features/appointments/types";
import { z } from "zod";

const timeSchema = z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format");

// Mock Appointments so we can show "Booked" slots on the schedule
const mockAppointments = [
  { id: "1", date: format(new Date(), "yyyy-MM-dd") + "T09:30:00Z", patientName: "John Doe" },
  { id: "2", date: format(addDays(new Date(), 1), "yyyy-MM-dd") + "T10:00:00Z", patientName: "Mary Smith" },
];

export function AvailabilityManager() {
  const { doctor } = useDoctorAuth();
  
  // Weekly View State
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [weeklySlots, setWeeklySlots] = useState<Record<string, AvailableSlot[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  
  // Modal State
  const [isAdding, setIsAdding] = useState(false);
  const [addDate, setAddDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));
  const [startTime, setStartTime] = useState<string>("09:00");
  const [endTime, setEndTime] = useState<string>("12:00");
  const [recurringWeeks, setRecurringWeeks] = useState<number>(0);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const daysOfWeek = Array.from({ length: 7 }).map((_, i) => addDays(currentWeekStart, i));

  // Fetch slots for the current week
  useEffect(() => {
    if (!doctor) return;
    setIsLoading(true);
    
    const fetchWeek = async () => {
      const results: Record<string, AvailableSlot[]> = {};
      try {
        await Promise.all(
          daysOfWeek.map(async (day) => {
            const dateStr = format(day, "yyyy-MM-dd");
            const res = await fetch(`/api/slots?doctorId=${doctor.id}&date=${dateStr}`);
            const data = await res.json();
            results[dateStr] = data.data || [];
          })
        );
        setWeeklySlots(results);
      } catch (err) {
        console.error("Failed to load week", err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchWeek();
  }, [doctor, currentWeekStart]);

  const handlePreviousWeek = () => setCurrentWeekStart(subWeeks(currentWeekStart, 1));
  const handleNextWeek = () => setCurrentWeekStart(addWeeks(currentWeekStart, 1));

  const handleSaveAvailability = async () => {
    if (!doctor) return;
    setError("");
    setSuccess("");

    if (!timeSchema.safeParse(startTime).success || !timeSchema.safeParse(endTime).success) {
      setError("Please select valid start and end times.");
      return;
    }

    if (startTime >= endTime) {
      setError("End time must be after start time.");
      return;
    }

    const selectedDate = parseISO(addDate);
    if (isBefore(selectedDate, startOfDay(new Date()))) {
      setError("You cannot add slots for past dates.");
      return;
    }

    setIsSaving(true);
    try {
      // Generate slots every 30 mins from start to end
      const generateSlots = (dateStr: string) => {
        const slots: AvailableSlot[] = [];
        const [sh, sm] = startTime.split(":").map(Number);
        const [eh, em] = endTime.split(":").map(Number);
        
        let curMins = sh * 60 + sm;
        const endMins = eh * 60 + em;
        
        while (curMins < endMins) {
          const h = Math.floor(curMins / 60).toString().padStart(2, "0");
          const m = (curMins % 60).toString().padStart(2, "0");
          slots.push({ startsAt: `${dateStr}T${h}:${m}:00Z`, durationMinutes: 30 });
          curMins += 30;
        }
        return slots;
      };

      // Handle recurring by generating dates
      const datesToUpdate = [addDate];
      for (let i = 1; i <= recurringWeeks; i++) {
        datesToUpdate.push(format(addWeeks(selectedDate, i), "yyyy-MM-dd"));
      }

      await Promise.all(datesToUpdate.map(async (d) => {
        // Fetch existing first to append
        const res = await fetch(`/api/slots?doctorId=${doctor.id}&date=${d}`);
        const existingData = await res.json();
        const existing = existingData.data || [];
        
        const newSlots = generateSlots(d);
        // Merge without duplicates
        const merged = [...existing];
        newSlots.forEach(ns => {
          if (!merged.some(m => m.startsAt === ns.startsAt)) {
            merged.push(ns);
          }
        });
        merged.sort((a, b) => a.startsAt.localeCompare(b.startsAt));

        await fetch("/api/slots", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ doctorId: doctor.id, date: d, slots: merged }),
        });
      }));

      setSuccess("Availability added successfully.");
      setTimeout(() => {
        setSuccess("");
        setIsAdding(false);
      }, 2000);
      
      // Refresh current week view if affected
      if (datesToUpdate.some(d => weeklySlots[d] !== undefined)) {
        setCurrentWeekStart(new Date(currentWeekStart)); // Trigger re-fetch
      }

    } catch (err: any) {
      setError(err.message || "Failed to save availability.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveSlot = async (dateStr: string, startsAt: string) => {
    if (!doctor) return;
    try {
      const updated = (weeklySlots[dateStr] || []).filter(s => s.startsAt !== startsAt);
      
      // Optimistic UI update
      setWeeklySlots(prev => ({ ...prev, [dateStr]: updated }));
      
      await fetch("/api/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorId: doctor.id, date: dateStr, slots: updated }),
      });
    } catch (error) {
      console.error("Failed to remove slot", error);
      setCurrentWeekStart(new Date(currentWeekStart)); // Revert on failure
    }
  };

  if (!doctor) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase">Availability Schedule</h3>
        </div>
        <Button onClick={() => setIsAdding(true)} className="bg-navy-900 text-white">
          <Plus className="size-4 mr-2" />
          Add availability
        </Button>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
        {/* Calendar Header */}
        <div className="flex items-center justify-between p-4 border-b border-stone-200 bg-stone-50">
          <div className="font-medium text-navy-900">
            Week of {format(currentWeekStart, "MMM d, yyyy")}
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="sm" className="px-2 text-stone-500" onClick={handlePreviousWeek}>
              <ChevronLeft className="size-5" />
            </Button>
            <Button variant="ghost" size="sm" className="px-2 text-stone-500" onClick={handleNextWeek}>
              <ChevronRight className="size-5" />
            </Button>
          </div>
        </div>

        {/* Weekly View */}
        <div className="divide-y divide-stone-100">
          {isLoading ? (
            <div className="flex justify-center py-12 text-stone-400">
              <Loader2 className="size-6 animate-spin" />
            </div>
          ) : (
            daysOfWeek.map((day) => {
              const dateStr = format(day, "yyyy-MM-dd");
              const slots = weeklySlots[dateStr] || [];
              const booked = mockAppointments.filter(m => m.date.startsWith(dateStr));
              
              const hasItems = slots.length > 0 || booked.length > 0;

              return (
                <div key={dateStr} className="flex flex-col md:flex-row p-4 md:p-6 transition-colors hover:bg-stone-50/50">
                  <div className="w-32 shrink-0 mb-4 md:mb-0">
                    <p className="font-medium text-navy-900 uppercase text-sm tracking-wide">{format(day, "EEE dd")}</p>
                  </div>
                  
                  <div className="flex-1">
                    {!hasItems ? (
                      <p className="text-sm text-stone-400">No availability</p>
                    ) : (
                      <div className="space-y-3">
                        {/* Render booked slots */}
                        {booked.map((b) => {
                          const timeStr = format(parseISO(b.date), "h:mm a");
                          return (
                            <div key={b.id} className="flex items-center text-sm">
                              <span className="w-20 font-medium text-stone-500">{timeStr}</span>
                              <div className="flex-1 ml-4 py-1.5 px-3 bg-stone-200 text-stone-700 rounded-md flex items-center border border-stone-300">
                                <span className="font-medium">Booked</span>
                                <span className="mx-2 text-stone-400">—</span>
                                <span>{b.patientName}</span>
                              </div>
                            </div>
                          );
                        })}

                        {/* Render available slots */}
                        {slots.map((slot) => {
                          const timeStr = format(parseISO(slot.startsAt), "h:mm a");
                          return (
                            <div key={slot.startsAt} className="flex items-center text-sm group">
                              <span className="w-20 font-medium text-navy-900">{timeStr}</span>
                              <div className="flex-1 ml-4 py-1.5 px-3 bg-emerald-50 text-emerald-800 rounded-md border border-emerald-100 flex items-center justify-between">
                                <span className="font-medium">Available</span>
                                <button 
                                  onClick={() => handleRemoveSlot(dateStr, slot.startsAt)}
                                  className="text-emerald-600 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                  aria-label="Remove slot"
                                >
                                  <Trash2 className="size-4" />
                                </button>
                              </div>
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

      {/* Add Availability Modal/Drawer Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-stone-100">
              <h3 className="font-serif text-xl text-navy-900">Add Availability</h3>
              <button onClick={() => setIsAdding(false)} className="text-stone-400 hover:text-stone-600 p-1">
                <X className="size-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {error && (
                <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-md border border-emerald-200">
                  {success}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-1.5">Date</label>
                  <Input 
                    type="date" 
                    value={addDate} 
                    onChange={(e) => setAddDate(e.target.value)} 
                    min={format(new Date(), "yyyy-MM-dd")}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-1.5">Start Time</label>
                    <Input 
                      type="time" 
                      value={startTime} 
                      onChange={(e) => setStartTime(e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy-900 mb-1.5">End Time</label>
                    <Input 
                      type="time" 
                      value={endTime} 
                      onChange={(e) => setEndTime(e.target.value)} 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-navy-900 mb-1.5">Repeat Weekly</label>
                  <select 
                    value={recurringWeeks}
                    onChange={(e) => setRecurringWeeks(Number(e.target.value))}
                    className="w-full bg-white border border-stone-200 text-navy-900 text-sm rounded-lg focus:ring-navy-900 focus:border-navy-900 block p-2.5"
                  >
                    <option value={0}>Does not repeat</option>
                    <option value={1}>For 1 additional week</option>
                    <option value={4}>For 4 additional weeks</option>
                    <option value={12}>For 12 additional weeks</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="p-5 border-t border-stone-100 bg-stone-50 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setIsAdding(false)} className="text-stone-600">
                Cancel
              </Button>
              <Button onClick={handleSaveAvailability} disabled={isSaving} className="bg-navy-900 text-white min-w-[100px]">
                {isSaving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
