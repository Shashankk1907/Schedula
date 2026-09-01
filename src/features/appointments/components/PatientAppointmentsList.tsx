"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/Button";
import type { Appointment } from "@/types/appointment";
import { Clock, Download, FileText, Star, RotateCcw, MapPin, Video, Loader2 } from "lucide-react";
import { generatePrescriptionPDF } from "@/lib/utils/pdf";
import { useAppointments } from "../hooks/useAppointments";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { AppointmentStatusBadge } from "./AppointmentStatusBadge";
import { PrescriptionModal } from "@/features/prescriptions/components/PrescriptionModal";
import { ReviewModal } from "@/features/reviews/components/ReviewModal";
import Link from "next/link";

type TabGroup = "upcoming" | "completed" | "cancelled" | "missed";

const TABS: { label: string; value: TabGroup }[] = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Missed", value: "missed" },
];

export function PatientAppointmentsList() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabGroup>("upcoming");
  const { appointments, status, changeStatus, refetch } = useAppointments({
    patientId: user?.id || "user-001",
  });

  const [selectedRxAppointment, setSelectedRxAppointment] = useState<Appointment | null>(null);
  const [selectedReviewAppointment, setSelectedReviewAppointment] = useState<Appointment | null>(null);

  const filteredAppointments = appointments.filter((app) => {
    const isUpcoming = ["confirmed", "pending", "upcoming"].includes(app.status);
    if (activeTab === "upcoming") return isUpcoming;
    return app.status === activeTab;
  });

  const handleDownloadPrescription = (app: Appointment) => {
    generatePrescriptionPDF(app);
  };

  const handleCancel = async (id: string) => {
    if (confirm("Are you sure you want to cancel this appointment?")) {
      await changeStatus(id, "cancelled");
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-navy-900 mb-2">My Appointments</h1>
        <p className="text-stone-500">View and manage your healthcare journey.</p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-4 mb-6 hide-scrollbar border-b border-stone-200">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-1 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab.value
                ? "border-navy-900 text-navy-900"
                : "border-transparent text-stone-500 hover:text-stone-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {status === "loading" && (
        <div className="flex items-center justify-center py-16 text-stone-400 gap-3">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Loading appointments…</span>
        </div>
      )}

      {/* Error state */}
      {status === "error" && (
        <div role="alert" className="p-4 bg-red-50 text-red-700 text-sm rounded-xl border border-red-200">
          Couldn&apos;t load appointments. Please refresh.
        </div>
      )}

      {/* List */}
      {status === "ready" && (
        <div className="space-y-4">
          {filteredAppointments.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-stone-200 shadow-sm">
              <p className="text-stone-500">No {activeTab} appointments found.</p>
              {activeTab === "upcoming" && (
                <Link href="/">
                  <Button className="mt-4 bg-navy-900 text-white hover:bg-navy-800">
                    Find a Doctor &amp; Book
                  </Button>
                </Link>
              )}
            </div>
          ) : (
            filteredAppointments.map((app) => {
              const dateObj = parseISO(app.date);

              return (
                <div
                  key={app.id}
                  className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm hover:border-stone-300 transition-all flex flex-col sm:flex-row gap-6"
                >
                  {/* Date/Time Block */}
                  <div className="flex sm:flex-col items-center sm:items-start gap-4 sm:gap-1 sm:w-32 shrink-0 sm:border-r border-stone-100 pr-4">
                    <div className="text-center sm:text-left">
                      <p className="text-sm font-bold tracking-widest text-stone-400 uppercase">
                        {format(dateObj, "MMM")}
                      </p>
                      <p className="font-serif text-3xl text-navy-900">
                        {format(dateObj, "dd")}
                      </p>
                    </div>
                    <div className="hidden sm:block h-px w-8 bg-stone-200 my-2" />
                    <div className="flex items-center gap-1.5 text-stone-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-sm font-medium">{app.startTime}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex flex-col sm:flex-row sm:justify-between items-start gap-3 mb-4">
                      <div>
                        <h3 className="text-xl font-serif text-navy-900">
                          {app.clinician || "Doctor"}
                        </h3>
                        <p className="text-stone-500">{app.specialty || "General Medicine"}</p>
                      </div>
                      <AppointmentStatusBadge status={app.status} className="uppercase tracking-wider px-3 py-1" />
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-stone-600 mb-6">
                      <div className="flex items-center gap-1.5 bg-stone-50 px-2.5 py-1 rounded-md">
                        {app.appointmentType === "online" ? (
                          <Video className="w-4 h-4 text-stone-400" />
                        ) : (
                          <MapPin className="w-4 h-4 text-stone-400" />
                        )}
                        <span className="capitalize">{app.appointmentType}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-stone-50 px-2.5 py-1 rounded-md">
                        <FileText className="w-4 h-4 text-stone-400" />
                        <span>{app.reason}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100">
                      {activeTab === "completed" && (
                        <>
                          {app.prescriptionAvailable ? (
                            <div className="flex flex-wrap items-center gap-2">
                              <Button
                                variant="outline"
                                className="text-navy-900 gap-2 border-stone-200 hover:bg-stone-50"
                                onClick={() => setSelectedRxAppointment(app)}
                              >
                                <FileText className="w-4 h-4" />
                                View Prescription
                              </Button>
                              <Button
                                variant="outline"
                                className="text-navy-900 gap-2 border-stone-200 hover:bg-stone-50"
                                onClick={() => handleDownloadPrescription(app)}
                              >
                                <Download className="w-4 h-4" />
                                Download PDF
                              </Button>
                            </div>
                          ) : (
                            <span className="text-sm text-stone-400 italic">
                              Prescription Not Available
                            </span>
                          )}
                          <div className="flex-1 min-w-[20px]" />
                          <Button
                            variant="ghost"
                            className="text-stone-500 gap-2 hover:text-navy-900"
                            onClick={() => setSelectedReviewAppointment(app)}
                          >
                            <Star className="w-4 h-4" />
                            Review
                          </Button>
                          <Link href="/">
                            <Button
                              variant="ghost"
                              className="text-blue-600 gap-2 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <RotateCcw className="w-4 h-4" />
                              Rebook
                            </Button>
                          </Link>
                        </>
                      )}

                      {activeTab === "upcoming" && (
                        <>
                          <div className="flex-1" />
                          <Button
                            variant="ghost"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleCancel(app.id)}
                          >
                            Cancel
                          </Button>
                        </>
                      )}

                      {(activeTab === "cancelled" || activeTab === "missed") && (
                        <>
                          <div className="flex-1" />
                          <Link href="/">
                            <Button
                              variant="outline"
                              className="text-navy-900 gap-2 border-stone-300"
                            >
                              <RotateCcw className="w-4 h-4" />
                              Rebook
                            </Button>
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Prescription Modal */}
      {selectedRxAppointment && (
        <PrescriptionModal
          appointment={selectedRxAppointment}
          isOpen={!!selectedRxAppointment}
          onClose={() => setSelectedRxAppointment(null)}
        />
      )}

      {/* Review Modal */}
      {selectedReviewAppointment && (
        <ReviewModal
          appointment={selectedReviewAppointment}
          isOpen={!!selectedReviewAppointment}
          onClose={() => setSelectedReviewAppointment(null)}
          onSuccess={() => {
            alert("Thank you for your review!");
            refetch();
          }}
        />
      )}
    </div>
  );
}
