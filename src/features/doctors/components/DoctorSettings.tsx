"use client";

import { useState } from "react";
import type { Doctor } from "@/types/doctor";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface DoctorSettingsProps {
  doctor: Doctor;
}

export function DoctorSettings({ doctor }: DoctorSettingsProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="bg-white border border-stone-200 shadow-sm rounded-xl overflow-hidden divide-y divide-stone-100">
      <div className="p-6 sm:p-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-serif text-navy-900">Personal Information</h2>
          <p className="text-sm text-stone-500 mt-1">
            Update your contact details and professional background.
          </p>
        </div>
        <Button
          variant={isEditing ? "primary" : "outline"}
          className={isEditing ? "bg-navy-900 text-white" : "bg-white text-navy-900"}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </Button>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Email</label>
            <Input defaultValue={doctor.email} disabled={!isEditing} />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Phone</label>
            <Input defaultValue={doctor.phone} disabled={!isEditing} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Clinic Name</label>
            <Input defaultValue={doctor.clinicName} disabled={!isEditing} />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Consultation Fee ($)</label>
            <Input type="number" defaultValue={doctor.consultationFee} disabled={!isEditing} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Qualification</label>
            <Input defaultValue={doctor.qualification} disabled={!isEditing} />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">Experience (years)</label>
            <Input type="number" defaultValue={doctor.experienceYears} disabled={!isEditing} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">About</label>
          <textarea
            className="w-full min-h-[120px] p-3 border border-stone-200 rounded-lg text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-navy-900/20 disabled:bg-stone-50 disabled:text-stone-500"
            defaultValue={doctor.about}
            disabled={!isEditing}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Clinical Focus (comma separated)
          </label>
          <Input defaultValue={doctor.focus.join(", ")} disabled={!isEditing} />
        </div>
      </div>
    </div>
  );
}
