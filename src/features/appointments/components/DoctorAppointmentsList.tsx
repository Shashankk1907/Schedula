"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/Button";

type AppointmentStatus = "confirmed" | "pending" | "cancelled";

// Mock Data
const mockAppointments = [
  { id: "1", patientName: "John Doe", date: "2024-05-15T14:30:00Z", reason: "Annual Checkup", status: "confirmed" as AppointmentStatus },
  { id: "2", patientName: "Mary Smith", date: "2024-05-15T16:00:00Z", reason: "Follow up", status: "pending" as AppointmentStatus },
  { id: "3", patientName: "Alice Johnson", date: "2024-05-16T10:00:00Z", reason: "Consultation", status: "confirmed" as AppointmentStatus },
  { id: "4", patientName: "Bob Brown", date: "2024-05-16T11:30:00Z", reason: "Blood test results", status: "cancelled" as AppointmentStatus },
];

export function DoctorAppointmentsList() {
  const [filter, setFilter] = useState<AppointmentStatus | "all">("all");

  const filteredAppointments = mockAppointments.filter(
    (app) => filter === "all" || app.status === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif text-navy-900">All Appointments</h1>
          <p className="text-sm text-stone-500 mt-1">Manage your upcoming and past patient visits.</p>
        </div>
        <div className="flex gap-2">
          {(["all", "confirmed", "pending", "cancelled"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                filter === status
                  ? "bg-navy-900 text-white border-navy-900"
                  : "bg-white text-stone-600 border-stone-200 hover:border-navy-900 hover:text-navy-900"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden">
        {filteredAppointments.length === 0 ? (
          <div className="p-12 text-center text-stone-500">
            <p>No appointments found for the selected filter.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50 text-sm text-stone-500">
                  <th className="py-3 px-5 font-medium">Patient Name</th>
                  <th className="py-3 px-5 font-medium">Date & Time</th>
                  <th className="py-3 px-5 font-medium">Reason</th>
                  <th className="py-3 px-5 font-medium">Status</th>
                  <th className="py-3 px-5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredAppointments.map((app) => (
                  <tr key={app.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="py-3 px-5 font-medium text-navy-900">{app.patientName}</td>
                    <td className="py-3 px-5 text-stone-600">
                      {format(parseISO(app.date), "MMM d, yyyy · h:mm a")}
                    </td>
                    <td className="py-3 px-5 text-stone-600">{app.reason}</td>
                    <td className="py-3 px-5">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          app.status === "confirmed"
                            ? "bg-emerald-50 text-emerald-700"
                            : app.status === "pending"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-right">
                      <Button variant="ghost" size="sm" className="text-navy-900 hover:text-navy-800">
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
