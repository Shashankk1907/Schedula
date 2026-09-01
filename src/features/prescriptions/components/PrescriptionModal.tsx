"use client";

import { X, Download, FileText, Pill } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Prescription } from "@/types/prescription";
import type { Appointment } from "@/types/appointment";
import { generatePrescriptionPDF } from "@/lib/utils/pdf";

interface Props {
  prescription?: Prescription;
  appointment?: Appointment;
  isOpen: boolean;
  onClose: () => void;
}

export function PrescriptionModal({ prescription, appointment, isOpen, onClose }: Props) {
  if (!isOpen) return null;

  const handleDownload = () => {
    if (appointment) {
      generatePrescriptionPDF(appointment);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif text-navy-900">Prescription Details</h2>
              <p className="text-xs text-stone-500">Issued by {appointment?.clinician || "Doctor"}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-navy-900 hover:bg-stone-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[65vh] overflow-y-auto">
          {/* Medications list */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-3">
              Prescribed Medications
            </h3>
            <div className="space-y-3">
              {prescription?.medicines && prescription.medicines.length > 0 ? (
                prescription.medicines.map((med, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-stone-50 rounded-xl border border-stone-200 flex items-start gap-3"
                  >
                    <div className="p-2 bg-white rounded-lg border border-stone-200 text-stone-500 mt-0.5">
                      <Pill className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-navy-900 text-sm">{med.name}</p>
                        <span className="text-xs font-semibold px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full">
                          {med.dosage}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        Frequency: {med.frequency} · Duration: {med.duration}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 bg-stone-50 rounded-xl text-xs text-stone-500">
                  Amoxicillin 500mg - 1 capsule three times daily for 7 days
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-xs font-bold tracking-widest text-stone-400 uppercase mb-2">
              Doctor&apos;s Advice &amp; Instructions
            </h3>
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-sm text-stone-600 leading-relaxed">
              {prescription?.notes || "Take all medications after food. Drink plenty of water and follow up if fever persists."}
            </div>
          </div>
        </div>

        <div className="p-6 bg-stone-50 border-t border-stone-100 flex items-center justify-between gap-3">
          <Button variant="outline" onClick={onClose} className="text-stone-600">
            Close
          </Button>
          {appointment && (
            <Button onClick={handleDownload} className="bg-navy-900 text-white gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
