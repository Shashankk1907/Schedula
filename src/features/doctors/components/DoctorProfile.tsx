import { Doctor } from "../types";
import { AvailabilityManager } from "./AvailabilityManager";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  return (
    <div className="max-w-4xl pb-20">
      <div className="mb-10">
        <h1 className="text-3xl font-serif text-navy-900">Settings</h1>
        <p className="text-sm text-stone-500 mt-2">Manage your profile, clinical details, and weekly availability.</p>
      </div>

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
            <h2 className="font-serif text-3xl text-navy-900 leading-tight">
              {doctor.name}
            </h2>
            <p className="text-base text-stone-500 mt-1">
              {doctor.specialty}
            </p>
          </div>
        </section>

        {/* Personal Information */}
        <section className="p-8 sm:p-10">
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <p className="text-sm font-medium text-stone-500 mb-1">Email</p>
              <p className="text-base text-navy-900">{doctor.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500 mb-1">Phone</p>
              <p className="text-base text-navy-900">+1 (555) 019-2831</p> {/* Static mock, model doesn't have phone */}
            </div>
          </div>
        </section>

        {/* Professional Information */}
        <section className="p-8 sm:p-10">
          <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">Professional Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-sm font-medium text-stone-500 mb-1">Education</p>
              <p className="text-base text-navy-900">{doctor.education}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-stone-500 mb-1">Experience</p>
              <p className="text-base text-navy-900">{doctor.yearsExperience} years</p>
            </div>
          </div>
          
          <div className="mb-8">
            <p className="text-sm font-medium text-stone-500 mb-3">About</p>
            <p className="text-base text-stone-700 leading-relaxed max-w-3xl">{doctor.about}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-stone-500 mb-3">Clinical Focus</p>
            <div className="flex flex-wrap gap-2">
              {doctor.focus.map((f) => (
                <span key={f} className="inline-flex px-3 py-1 bg-stone-100 text-stone-700 text-sm font-medium rounded-full">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Availability */}
        <section className="p-8 sm:p-10 bg-stone-50/50">
          <AvailabilityManager />
        </section>

      </div>
    </div>
  );
}
