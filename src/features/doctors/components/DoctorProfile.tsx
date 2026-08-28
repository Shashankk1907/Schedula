import { Doctor } from "../types";
import { GraduationCap, Stethoscope } from "lucide-react";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="bg-stone-50 border border-stone-200 p-6 md:p-8">
      <div className="flex flex-col sm:flex-row gap-6 mb-8 items-start">
        <div className="grid size-16 place-items-center rounded-full bg-navy-900 text-xl font-semibold text-white shrink-0">
          {doctor.initials}
        </div>
        <div>
          <h2 className="font-serif text-3xl text-navy-900 mb-2">{doctor.name}</h2>
          <p className="text-lg text-stone-600 font-medium">{doctor.specialty}</p>
        </div>
      </div>

      <div className="space-y-6 text-sm text-stone-700 leading-relaxed">
        <p className="text-base">{doctor.about}</p>
        
        <div className="pt-4 border-t border-stone-200 grid sm:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-2 font-medium text-navy-900 mb-2">
              <Stethoscope className="size-4" />
              Clinical Focus
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-stone-600 marker:text-stone-300">
              {doctor.focus.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-2 font-medium text-navy-900 mb-2">
              <GraduationCap className="size-4" />
              Education
            </div>
            <p className="text-stone-600">{doctor.education}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
