import { Doctor } from "@/features/doctors/types";
import { format, parseISO } from "date-fns";
import { CheckCircle2, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ConfirmationProps {
  doctor: Doctor;
  date: string;
  time: string;
  onHome: () => void;
}

export function Confirmation({ doctor, date, time, onHome }: ConfirmationProps) {
  return (
    <div className="bg-white border border-stone-200 p-8 sm:p-12 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle2 className="size-16 text-emerald-600" strokeWidth={1.5} />
      </div>
      
      <h2 className="font-serif text-3xl text-navy-900 mb-2">Appointment Confirmed</h2>
      <p className="text-stone-600 mb-8 max-w-md mx-auto">
        Your appointment with {doctor.name} has been successfully scheduled. We&apos;ve sent a confirmation email with these details.
      </p>

      <div className="bg-stone-50 border border-stone-200 p-6 max-w-sm mx-auto mb-10 text-left">
        <div className="flex items-start gap-4 mb-4">
          <Calendar className="size-5 text-navy-900 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-stone-500">Date</p>
            <p className="text-navy-900 font-medium">{format(parseISO(date), "EEEE, MMMM d, yyyy")}</p>
          </div>
        </div>
        <div className="flex items-start gap-4">
          <Clock className="size-5 text-navy-900 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-stone-500">Time</p>
            <p className="text-navy-900 font-medium">{format(parseISO(time), "h:mm a")} (30 min)</p>
          </div>
        </div>
      </div>

      <Button onClick={onHome} size="lg">
        Return to Dashboard
      </Button>
    </div>
  );
}
