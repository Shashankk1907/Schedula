"use client";

import type { Doctor } from "@/types/doctor";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="max-w-4xl pb-20">
      <div className="bg-white border border-stone-200 shadow-sm rounded-xl overflow-hidden divide-y divide-stone-100">
        {/* Doctor Identity */}
        <section className="p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div
            aria-hidden="true"
            className="grid size-20 place-items-center rounded-full bg-navy-900 text-2xl font-serif font-medium text-white shrink-0"
          >
            {doctor.initials}
          </div>
          <div>
            <h2 className="font-serif text-3xl text-navy-900 leading-tight">{doctor.name}</h2>
            <p className="text-base text-stone-500 mt-1">{doctor.specialty}</p>
            {doctor.clinicName && (
              <p className="text-sm text-stone-400 mt-0.5">{doctor.clinicName}</p>
            )}
          </div>
        </section>

        {/* Professional Information */}
        <section className="p-8 sm:p-10">
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">
            Professional Background
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <span className="block text-sm font-medium text-stone-500 mb-1">Qualification</span>
              <span className="text-navy-900">{doctor.qualification}</span>
            </div>
            <div>
              <span className="block text-sm font-medium text-stone-500 mb-1">Experience</span>
              <span className="text-navy-900">{doctor.experienceYears} years</span>
            </div>
          </div>

          <div className="mb-8">
            <span className="block text-sm font-medium text-stone-500 mb-3">About</span>
            <p className="text-sm text-stone-700 leading-relaxed whitespace-pre-line">
              {doctor.about}
            </p>
          </div>

          <div>
            <span className="block text-sm font-medium text-stone-500 mb-3">Clinical Focus</span>
            <div className="flex flex-wrap gap-2">
              {doctor.focus.map((focusItem) => (
                <span
                  key={focusItem}
                  className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-xs font-medium"
                >
                  {focusItem}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
