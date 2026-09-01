"use client";

import { useState, useMemo } from "react";
import type { Doctor } from "@/types/doctor";
import { ChevronRight } from "lucide-react";

interface DoctorListProps {
  doctors: Doctor[];
  selectedDoctorId?: string;
  onSelect: (id: string) => void;
}

const ALL_SPECIALTIES = "All";

export function DoctorList({ doctors, selectedDoctorId, onSelect }: DoctorListProps) {
  const [query, setQuery] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState(ALL_SPECIALTIES);

  // Derive unique specialty labels from data
  const specialties = useMemo(() => {
    const unique = Array.from(new Set(doctors.map((d) => d.specialty)));
    return [ALL_SPECIALTIES, ...unique];
  }, [doctors]);

  // Filter list
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((d) => {
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.focus.some((f) => f.toLowerCase().includes(q));
      const matchesSpecialty =
        activeSpecialty === ALL_SPECIALTIES || d.specialty === activeSpecialty;
      return matchesQuery && matchesSpecialty;
    });
  }, [doctors, query, activeSpecialty]);

  return (
    <div className="space-y-5">
      {/* Search */}
      <div className="relative">
        <label htmlFor="doctor-search" className="sr-only">
          Search by doctor or specialty
        </label>
        <input
          id="doctor-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by doctor or specialty…"
          className="w-full border border-stone-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-stone-400 focus:border-navy-900 focus:outline-none transition-colors"
        />
      </div>

      {/* Specialty filter pills */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by specialty"
      >
        {specialties.map((s) => {
          const isActive = s === activeSpecialty;
          return (
            <button
              key={s}
              onClick={() => setActiveSpecialty(s)}
              aria-pressed={isActive}
              className={`px-3 py-1 text-xs font-medium border rounded-full transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-navy-900 focus-visible:ring-offset-1 ${
                isActive
                  ? "bg-navy-900 border-navy-900 text-white"
                  : "bg-white border-stone-200 text-stone-600 hover:border-navy-900"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center border border-stone-200 bg-white">
          <p className="text-navy-900 font-medium">No doctors match your search.</p>
          <p className="text-sm text-stone-500 mt-1">Try a different name or specialty.</p>
        </div>
      ) : (
        <div className="divide-y divide-stone-100 border border-stone-200 bg-white">
          {filtered.map((doctor) => {
            const isSelected = selectedDoctorId === doctor.id;
            const isAvailableToday = doctor.nextAvailable?.startsWith("Today") ?? false;

            return (
              <button
                key={doctor.id}
                onClick={() => onSelect(doctor.id)}
                type="button"
                aria-pressed={isSelected}
                className={`group w-full text-left px-6 py-6 sm:py-7 transition-colors flex flex-col sm:flex-row sm:items-start gap-5 ${
                  isSelected ? "bg-navy-900" : "bg-white hover:bg-stone-50"
                }`}
              >
                {/* Monogram */}
                <div
                  aria-hidden="true"
                  className={`shrink-0 grid size-12 place-items-center rounded-full text-sm font-semibold tracking-tight ${
                    isSelected
                      ? "bg-white/15 text-white"
                      : "bg-stone-100 text-navy-900"
                  }`}
                >
                  {doctor.initials}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-medium uppercase tracking-widest mb-1 ${
                      isSelected ? "text-navy-300" : "text-stone-400"
                    }`}
                  >
                    {doctor.specialty}
                  </p>
                  <h3
                    className={`font-serif text-xl leading-snug mb-1 ${
                      isSelected ? "text-white" : "text-navy-900"
                    }`}
                  >
                    {doctor.name}
                  </h3>
                  <p
                    className={`text-sm mb-3 ${
                      isSelected ? "text-navy-200" : "text-stone-500"
                    }`}
                  >
                    {doctor.experienceYears} yrs · {doctor.qualification}
                  </p>
                  <div
                    className={`flex flex-wrap gap-x-3 gap-y-0.5 text-sm mb-4 ${
                      isSelected ? "text-navy-100" : "text-stone-600"
                    }`}
                  >
                    {doctor.focus.map((f) => (
                      <span key={f}>{f}</span>
                    ))}
                  </div>

                  {/* Next available */}
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full shrink-0 ${
                        isAvailableToday
                          ? isSelected ? "bg-emerald-300" : "bg-emerald-500"
                          : isSelected ? "bg-navy-300" : "bg-stone-300"
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        isAvailableToday
                          ? isSelected ? "text-emerald-200" : "text-emerald-700"
                          : isSelected ? "text-navy-300" : "text-stone-500"
                      }`}
                    >
                      Next available: {doctor.nextAvailable ?? "Check availability"}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div
                  className={`shrink-0 flex items-center gap-1 text-sm font-medium self-center transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-stone-400 group-hover:text-navy-900"
                  }`}
                >
                  <span>{isSelected ? "Selected" : "View doctor"}</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
