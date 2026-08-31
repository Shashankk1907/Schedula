"use client";

import { useState, useEffect } from "react";
import { useDoctorAuth } from "../../auth/hooks/useDoctorAuth";
import { format, parseISO, isBefore, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from "date-fns";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader2, Plus, Trash2, ChevronLeft, ChevronRight, X, Calendar as CalendarIcon, Clock } from "lucide-react";
import { AvailableSlot } from "@/features/appointments/types";
import { z } from "zod";

const timeSchema = z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format");

// Mock Appointments so we can show "Booked" slots on the schedule
const mockAppointments = [
  { id: "1", date: format(new Date(), "yyyy-MM-dd") + "T09:30:00Z", patientName: "John Doe" },
  { id: "2", date: format(addDays(new Date(), 1), "yyyy-MM-dd") + "T10:00:00Z", patientName: "Mary Smith" },
];

const WEEK_DAYS = [
  { id: 1, label: "Mon" },
  { id: 2, label: "Tue" },
  { id: 3, label: "Wed" },
  { id: 4, label: "Thu" },
  { id: 5, label: "Fri" },
  { id: 6, label: "Sat" },
  { id: 0, label: "Sun" },
];

export function AvailabilityManager() {
  const { doctor } = useDoctorAuth();
  
  // Weekly View State
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [weeklySlots, setWeeklySlots] = useState<Record<string, AvailableSlot[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  
  // Modal State
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<"single" | "recurring">("recurring");
  const [addDate, setAddDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 4, 5]); // Default Mon-Fri
  const [startTime, setStartTime] = useState<string>("09:00");
  const [endTime, setEndTime] = useState<string>("17:00");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const daysOfWeek = Array.from({ length: 7 }).map((_, i) => addDays(currentWeekStart, i));

  // Fetch slots for the current week
  useEffect(() => {
    if (!doctor) return;
    
    // Simulating API call for now to avoid actual endpoint dependency errors
    const fetchWeek = async () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    };
    
    fetchWeek();
  }, [doctor, currentWeekStart]);

  const handlePreviousWeek = () => setCurrentWeekStart(subWeeks(currentWeekStart, 1));
  const handleNextWeek = () => setCurrentWeekStart(addWeeks(currentWeekStart, 1));

  const toggleDay = (dayId: number) => {
    setSelectedDays(prev => 
      prev.includes(dayId) ? prev.filter(id => id !== dayId) : [...prev, dayId].sort()
    );
  };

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

    setIsSaving(true);
    try {
      // Mock saving logic
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setSuccess("Availability updated successfully.");
      setTimeout(() => {
        setSuccess("");
        setIsAdding(false);
      }, 1500);

    } catch (err: unknown) {
      const error = err as Error;
      setError(error.message || "Failed to save availability.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveSlot = async (dateStr: string, startsAt: string) => {
    if (!doctor) return;
    try {
      const updated = (weeklySlots[dateStr] || []).filter(s => s.startsAt !== startsAt);
      setWeeklySlots(prev => ({ ...prev, [dateStr]: updated }));
    } catch (error) {
      console.error("Failed to remove slot", error);
    }
  };

  if (!doctor) return null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h3 className="text-xl font-serif text-navy-900">Manage Availability</h3>
          <p className="text-sm text-stone-500 mt-1">Set your standard working hours and manage specific date overrides.</p>
        </div>
        <Button onClick={() => setIsAdding(true)} className="bg-navy-900 text-white shrink-0">
          <Plus className="size-4 mr-2" />
          Add Slots
        </Button>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
        {/* Calendar Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-stone-200 bg-stone-50/80 gap-4">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-stone-400" />
            <div className="font-medium text-navy-900">
              {format(currentWeekStart, "MMM d")} - {format(addDays(currentWeekStart, 6), "MMM d, yyyy")}
            </div>
          </div>
          <div className="flex bg-white border border-stone-200 rounded-lg p-1 shadow-sm">
            <button className="px-3 py-1.5 text-stone-500 hover:bg-stone-100 rounded-md transition-colors" onClick={handlePreviousWeek}>
              <ChevronLeft className="size-5" />
            </button>
            <div className="w-px bg-stone-200 mx-1"></div>
            <button className="px-4 py-1.5 text-sm font-medium text-stone-600 hover:bg-stone-100 rounded-md transition-colors" onClick={() => setCurrentWeekStart(startOfWeek(new Date(), { weekStartsOn: 1 }))}>
              Today
            </button>
            <div className="w-px bg-stone-200 mx-1"></div>
            <button className="px-3 py-1.5 text-stone-500 hover:bg-stone-100 rounded-md transition-colors" onClick={handleNextWeek}>
              <ChevronRight className="size-5" />
            </button>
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
              const isCurrentDay = isSameDay(day, new Date());

              return (
                <div key={dateStr} className={`flex flex-col md:flex-row p-5 md:p-6 transition-colors hover:bg-stone-50/50 ${isCurrentDay ? 'bg-stone-50' : ''}`}>
                  <div className="w-40 shrink-0 mb-4 md:mb-0 flex items-center gap-3">
                    <div className={`text-2xl font-light ${isCurrentDay ? 'text-navy-900 font-medium' : 'text-stone-400'}`}>
                      {format(day, "dd")}
                    </div>
                    <div>
                      <p className={`font-medium uppercase text-xs tracking-wider ${isCurrentDay ? 'text-blue-600' : 'text-stone-500'}`}>{format(day, "EEEE")}</p>
                      {isCurrentDay && <span className="text-[10px] font-semibold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded mt-1 inline-block">TODAY</span>}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    {!hasItems ? (
                      <p className="text-sm text-stone-400 italic py-2">No availability set</p>
                    ) : (
                      <div className="space-y-3">
                        {/* Render booked slots */}
                        {booked.map((b) => {
                          const timeStr = format(parseISO(b.date), "h:mm a");
                          return (
                            <div key={b.id} className="flex flex-wrap items-center text-sm group">
                              <span className="w-24 font-medium text-stone-500">{timeStr}</span>
                              <div className="flex-1 min-w-[200px] py-2 px-4 bg-stone-100 text-stone-700 rounded-lg flex items-center border border-stone-200">
                                <div className="w-2 h-2 rounded-full bg-red-400 mr-3"></div>
                                <span className="font-medium">Booked</span>
                                <span className="mx-2 text-stone-400">•</span>
                                <span className="truncate">{b.patientName}</span>
                              </div>
                            </div>
                          );
                        })}

                        {/* Render available slots */}
                        {slots.map((slot) => {
                          const timeStr = format(parseISO(slot.startsAt), "h:mm a");
                          return (
                            <div key={slot.startsAt} className="flex flex-wrap items-center text-sm group">
                              <span className="w-24 font-medium text-navy-900">{timeStr}</span>
                              <div className="flex-1 min-w-[200px] py-2 px-4 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100 flex items-center justify-between transition-colors group-hover:border-emerald-200">
                                <div className="flex items-center">
                                  <div className="w-2 h-2 rounded-full bg-emerald-400 mr-3"></div>
                                  <span className="font-medium">Available to book</span>
                                </div>
                                <button 
                                  onClick={() => handleRemoveSlot(dateStr, slot.startsAt)}
                                  className="text-emerald-600 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-white rounded"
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

      {/* Add Availability Drawer Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/40 backdrop-blur-sm">
          <div className="bg-white shadow-2xl w-full max-w-md h-full flex flex-col animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <div>
                <h3 className="font-serif text-2xl text-navy-900">Add Availability</h3>
                <p className="text-sm text-stone-500 mt-1">Create open slots for patients to book.</p>
              </div>
              <button onClick={() => setIsAdding(false)} className="text-stone-400 hover:bg-stone-100 p-2 rounded-full transition-colors">
                <X className="size-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {error && (
                <div className="p-4 mb-6 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200">
                  {error}
                </div>
              )}
              {success && (
                <div className="p-4 mb-6 bg-emerald-50 text-emerald-700 text-sm rounded-xl border border-emerald-200">
                  {success}
                </div>
              )}

              {/* Mode Toggle */}
              <div className="flex p-1 bg-stone-100 rounded-xl mb-8">
                <button 
                  onClick={() => setActiveTab("recurring")}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === "recurring" ? "bg-white text-navy-900 shadow-sm" : "text-stone-500 hover:text-navy-900"}`}
                >
                  Recurring Hours
                </button>
                <button 
                  onClick={() => setActiveTab("single")}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === "single" ? "bg-white text-navy-900 shadow-sm" : "text-stone-500 hover:text-navy-900"}`}
                >
                  Specific Date
                </button>
              </div>

              <div className="space-y-8">
                {activeTab === "recurring" ? (
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-3">Select Days of Week</label>
                    <div className="flex flex-wrap gap-2">
                      {WEEK_DAYS.map((day) => (
                        <button
                          key={day.id}
                          onClick={() => toggleDay(day.id)}
                          className={`w-12 h-12 rounded-full text-sm font-medium transition-all ${
                            selectedDays.includes(day.id) 
                            ? "bg-navy-900 text-white shadow-md shadow-navy-900/20" 
                            : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                          }`}
                        >
                          {day.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-bold text-navy-900 mb-3">Select Date</label>
                    <Input 
                      type="date" 
                      value={addDate} 
                      onChange={(e) => setAddDate(e.target.value)} 
                      min={format(new Date(), "yyyy-MM-dd")}
                      className="bg-stone-50 border-stone-200"
                    />
                  </div>
                )}
                
                <div className="space-y-4 pt-4 border-t border-stone-100">
                  <label className="block text-sm font-bold text-navy-900">Time Window</label>
                  <p className="text-xs text-stone-500 -mt-3 mb-2">30-minute bookable slots will be generated within this window.</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1 relative">
                      <Clock className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                      <Input 
                        type="time" 
                        value={startTime} 
                        onChange={(e) => setStartTime(e.target.value)} 
                        className="pl-9 bg-stone-50 border-stone-200"
                      />
                    </div>
                    <span className="text-stone-400 font-medium">to</span>
                    <div className="flex-1 relative">
                      <Clock className="absolute left-3 top-2.5 w-4 h-4 text-stone-400" />
                      <Input 
                        type="time" 
                        value={endTime} 
                        onChange={(e) => setEndTime(e.target.value)} 
                        className="pl-9 bg-stone-50 border-stone-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Templates */}
                <div className="pt-6">
                  <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Quick Fill</label>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm" onClick={() => { setStartTime("09:00"); setEndTime("17:00"); }} className="text-stone-600 bg-white">9am - 5pm</Button>
                    <Button variant="outline" size="sm" onClick={() => { setStartTime("08:00"); setEndTime("12:00"); }} className="text-stone-600 bg-white">Morning Shift</Button>
                    <Button variant="outline" size="sm" onClick={() => { setStartTime("13:00"); setEndTime("18:00"); }} className="text-stone-600 bg-white">Afternoon Shift</Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-stone-100 bg-stone-50 flex gap-3">
              <Button variant="outline" onClick={() => setIsAdding(false)} className="flex-1 bg-white">
                Cancel
              </Button>
              <Button onClick={handleSaveAvailability} disabled={isSaving || (activeTab === "recurring" && selectedDays.length === 0)} className="flex-1 bg-navy-900 text-white">
                {isSaving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                Create Slots
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

