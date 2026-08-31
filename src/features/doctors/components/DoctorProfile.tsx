"use client";

import { useState } from "react";
import { Doctor } from "../types";
import { AvailabilityManager } from "./AvailabilityManager";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface DoctorProfileProps {
  doctor: Doctor;
}

export function DoctorProfile({ doctor }: DoctorProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-4xl pb-20">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-navy-900">Profile & Settings</h1>
          <p className="text-sm text-stone-500 mt-2">Manage your profile, clinical details, and weekly availability.</p>
        </div>
        <Button 
          variant={isEditing ? "primary" : "outline"} 
          className={isEditing ? "bg-navy-900 text-white" : "bg-white text-navy-900"}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Save Profile" : "Edit Profile"}
        </Button>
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

        {isEditing && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            {/* Personal Information */}
            <section className="p-8 sm:p-10 border-t border-stone-100">
              <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">Personal Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <span className="text-stone-500 w-32 shrink-0">Email</span>
                  <span className="font-medium text-navy-900">{doctor.about}</span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-500 mb-1">Phone</label>
                  <Input defaultValue="+1 (555) 019-2831" />
                </div>
              </div>
            </section>

            {/* Professional Information */}
            <section className="p-8 sm:p-10 border-t border-stone-100">
              <h3 className="text-sm font-bold tracking-widest text-stone-400 uppercase mb-6">Professional Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className="block text-sm font-medium text-stone-500 mb-1">Education</label>
                  <Input defaultValue={doctor.education} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-500 mb-1">Experience (years)</label>
                  <Input type="number" defaultValue={doctor.yearsExperience} />
                </div>
              </div>
              
              <div className="mb-8">
                <label className="block text-sm font-medium text-stone-500 mb-3">About</label>
                <textarea 
                  className="w-full min-h-[100px] p-3 border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-navy-900/20"
                  defaultValue={doctor.about}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-500 mb-3">Clinical Focus (comma separated)</label>
                <Input defaultValue={doctor.focus.join(", ")} />
              </div>
            </section>
          </div>
        )}

        {/* Availability */}
        {!isEditing && (
          <section className="p-8 sm:p-10 bg-stone-50/50">
            <AvailabilityManager />
          </section>
        )}

      </div>
    </div>
  );
}

