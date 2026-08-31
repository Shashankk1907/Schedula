"use client";

import { useState, useEffect } from "react";
import { useDoctorAuth } from "../../auth/hooks/useDoctorAuth";
import { format, parseISO, isBefore, startOfDay } from "date-fns";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { AvailableSlot } from "@/features/appointments/types";
import { z } from "zod";

const timeSchema = z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Invalid time format");

export function AvailabilityManager() {
  const { doctor } = useDoctorAuth();
  const [date, setDate] = useState<string>(format(new Date(), "yyyy-MM-dd"));
  const [slots, setSlots] = useState<AvailableSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newTime, setNewTime] = useState<string>("09:00");
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!doctor || !date) return;
    
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    fetch(`/api/slots?doctorId=${doctor.id}&date=${date}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Failed to load slots.");
        }
        return res.json();
      })
      .then((data) => {
        setSlots(data.data || []);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to connect to the server. Please check your connection.");
      })
      .finally(() => setIsLoading(false));
  }, [doctor, date]);

  const handleAddSlot = () => {
    setError("");
    setSuccess("");

    if (!timeSchema.safeParse(newTime).success) {
      setError("Please select a valid time.");
      return;
    }

    const selectedDate = parseISO(date);
    if (isBefore(selectedDate, startOfDay(new Date()))) {
      setError("You cannot add slots for past dates.");
      return;
    }

    const newStartsAt = `${date}T${newTime}:00Z`;
    // Check if slot already exists
    if (slots.some(s => s.startsAt === newStartsAt)) {
      setError("This time slot already exists.");
      return;
    }
    
    setSlots([...slots, { startsAt: newStartsAt, durationMinutes: 30 }].sort((a, b) => a.startsAt.localeCompare(b.startsAt)));
  };

  const handleRemoveSlot = (startsAt: string) => {
    setSuccess("");
    setSlots(slots.filter(s => s.startsAt !== startsAt));
  };

  const handleSave = async () => {
    if (!doctor) return;
    setIsSaving(true);
    setError("");
    setSuccess("");
    
    try {
      const response = await fetch("/api/slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doctorId: doctor.id, date, slots }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to save availability.");
      }
      
      setSuccess("Availability saved successfully.");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "A network error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!doctor) return null;

  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm mt-8">
      <div className="px-6 py-5 border-b border-stone-100 bg-stone-50/50">
        <h3 className="font-serif text-xl text-navy-900">Availability & Slots</h3>
        <p className="text-sm text-stone-500 mt-1">Manage your working hours for specific dates. These slots will be available for patients to book.</p>
      </div>
      
      <div className="p-6">
        {error && (
          <div role="alert" className="mb-6 p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
            {error}
          </div>
        )}
        {success && (
          <div role="alert" className="mb-6 p-3 bg-emerald-50 text-emerald-700 text-sm rounded-md border border-emerald-200">
            {success}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-end gap-5 mb-6">
          <div className="space-y-2 flex-1">
            <label htmlFor="date" className="block text-sm font-medium text-navy-900">
              Select Date
            </label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={format(new Date(), "yyyy-MM-dd")}
            />
          </div>
          
          <div className="space-y-2 flex-1">
            <label htmlFor="time" className="block text-sm font-medium text-navy-900">
              Add Time Slot (30m)
            </label>
            <div className="flex gap-2">
              <Input
                id="time"
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />
              <Button type="button" onClick={handleAddSlot} className="bg-navy-900 text-white shrink-0" aria-label="Add time slot">
                <Plus className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-8 text-stone-400">
            <Loader2 className="size-5 animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {slots.length === 0 ? (
                <p className="text-sm text-stone-500 py-4 w-full text-center border border-dashed border-stone-200 rounded-lg">
                  No slots configured for this date.
                </p>
              ) : (
                slots.map((slot) => {
                  const timeLabel = format(parseISO(slot.startsAt), "h:mm a");
                  return (
                    <div key={slot.startsAt} className="flex items-center gap-1 bg-stone-50 border border-stone-200 rounded-full pl-4 pr-1 py-1">
                      <span className="text-sm font-medium text-navy-900">{timeLabel}</span>
                      <button 
                        onClick={() => handleRemoveSlot(slot.startsAt)}
                        className="p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        aria-label={`Remove slot for ${timeLabel}`}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            
            <div className="pt-4 border-t border-stone-100 flex justify-end">
              <Button 
                onClick={handleSave} 
                disabled={isSaving}
                className="bg-[#059669] hover:bg-emerald-700 text-white min-w-[120px]"
              >
                {isSaving ? <Loader2 className="size-4 animate-spin mr-2" /> : null}
                Save Availability
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
