import { Doctor } from "../types";
import { ChevronRight } from "lucide-react";

interface DoctorListProps {
  doctors: Doctor[];
  selectedDoctorId?: string;
  onSelect: (id: string) => void;
}

export function DoctorList({ doctors, selectedDoctorId, onSelect }: DoctorListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {doctors.map((doctor) => {
        const isSelected = selectedDoctorId === doctor.id;
        
        return (
          <button
            key={doctor.id}
            onClick={() => onSelect(doctor.id)}
            type="button"
            className={`group text-left p-6 transition-colors border ${
              isSelected 
                ? "bg-navy-900 border-navy-900" 
                : "bg-white border-stone-200 hover:border-navy-900"
            }`}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`grid size-12 place-items-center rounded-full text-sm font-semibold transition-colors ${
                isSelected ? "bg-white text-navy-900" : "bg-stone-100 text-navy-900"
              }`}>
                {doctor.initials}
              </div>
              <div>
                <h3 className={`font-serif text-lg leading-tight ${isSelected ? "text-white" : "text-navy-900"}`}>
                  {doctor.name}
                </h3>
                <p className={`text-sm font-medium ${isSelected ? "text-navy-200" : "text-stone-600"}`}>
                  {doctor.specialty}
                </p>
              </div>
            </div>
            
            <div className="space-y-1 mb-6">
              {doctor.focus.map((f, i) => (
                <p key={i} className={`text-sm ${isSelected ? "text-navy-100" : "text-stone-500"}`}>
                  • {f}
                </p>
              ))}
            </div>

            <div className={`flex items-center justify-between text-sm font-medium ${
              isSelected ? "text-white" : "text-stone-500 group-hover:text-navy-900"
            }`}>
              <span>{isSelected ? "Selected" : "Select Doctor"}</span>
              <ChevronRight className="size-4" />
            </div>
          </button>
        );
      })}
    </div>
  );
}
