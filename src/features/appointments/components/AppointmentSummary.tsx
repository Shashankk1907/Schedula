import { Doctor } from "@/features/doctors/types";
import { format, parseISO } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";

interface AppointmentSummaryProps {
  doctor: Doctor;
  date: string;
  time: string;
  reason: string;
  onReasonChange: (val: string) => void;
}

export function AppointmentSummary({ doctor, date, time, reason, onReasonChange }: AppointmentSummaryProps) {
  return (
    <div className="bg-white border border-stone-200 p-6 sm:p-8">
      <h3 className="font-serif text-2xl text-navy-900 mb-6">Review & Confirm</h3>
      
      <div className="grid sm:grid-cols-2 gap-8 mb-8">
        <div>
          <p className="text-sm font-medium text-stone-500 mb-2">Provider</p>
          <p className="font-serif text-lg text-navy-900">{doctor.name}</p>
          <p className="text-sm text-stone-600">{doctor.specialty}</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Calendar className="size-5 text-navy-900 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-stone-500">Date</p>
              <p className="text-navy-900">{format(parseISO(date), "EEEE, MMMM d, yyyy")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="size-5 text-navy-900 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-stone-500">Time</p>
              <p className="text-navy-900">{format(parseISO(time), "h:mm a")} (30 min)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-navy-900 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-stone-500">Location</p>
              <p className="text-navy-900">Main Clinic, Room 204</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-200 pt-6">
        <label htmlFor="reason" className="block text-sm font-medium text-stone-700 mb-2">
          Reason for visit (Optional)
        </label>
        <textarea
          id="reason"
          rows={3}
          className="w-full border border-stone-300 p-3 text-sm focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500 transition-colors placeholder:text-stone-400"
          placeholder="Briefly describe what you'd like to discuss..."
          value={reason}
          onChange={(e) => onReasonChange(e.target.value)}
        />
      </div>
    </div>
  );
}
