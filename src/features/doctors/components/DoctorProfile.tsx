import { Doctor } from "../types";
import { AvailabilityManager } from "./AvailabilityManager";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="bg-white border border-stone-200">
      {/* Header band */}
      <div className="px-6 py-8 sm:px-8 border-b border-stone-100">
        <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-3">
          {doctor.specialty}
        </p>
        <div className="flex items-start gap-5">
          <div
            aria-hidden="true"
            className="grid size-14 place-items-center rounded-full bg-navy-900 text-base font-semibold text-white shrink-0"
          >
            {doctor.initials}
          </div>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-navy-900 leading-tight">
              {doctor.name}
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              {doctor.yearsExperience} years experience · {doctor.education}
            </p>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="px-6 py-6 sm:px-8 border-b border-stone-100">
        <p className="text-base text-stone-700 leading-relaxed">{doctor.about}</p>
      </div>

      {/* Clinical focus */}
      <div className="px-6 py-6 sm:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-stone-400 mb-4">
          Clinical focus
        </p>
        <ul className="space-y-2" role="list">
          {doctor.focus.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-stone-700">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 rounded-full bg-navy-900 shrink-0"
              />
              {f}
            </li>
          ))}
        </ul>
      </div>
      
      <AvailabilityManager />
    </div>
  );
}
