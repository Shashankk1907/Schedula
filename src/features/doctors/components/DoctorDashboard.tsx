"use client";

import { useDoctorAuth } from "../../auth/hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Calendar, Clock, Users } from "lucide-react";

export function DoctorDashboard() {
  const { doctor } = useDoctorAuth();

  // Mock appointments for dashboard view
  const pendingAppointments = 2;
  const confirmedAppointments = 5;

  if (!doctor) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-navy-900">Welcome, {doctor.name}</h1>
        <p className="text-stone-500 mt-2">Here is a quick overview of your schedule.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-full">
            <Clock className="size-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500">Pending Requests</p>
            <p className="text-2xl font-serif text-navy-900">{pendingAppointments}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-stone-100 text-navy-900 rounded-full">
            <Calendar className="size-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500">Confirmed Today</p>
            <p className="text-2xl font-serif text-navy-900">{confirmedAppointments}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-stone-50 text-stone-600 rounded-full">
            <Users className="size-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500">Total Patients</p>
            <p className="text-2xl font-serif text-navy-900">124</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif text-navy-900">Upcoming Appointments</h2>
            <Link href="/doctor/appointments" className="text-sm font-medium text-navy-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded-sm">
              View all
            </Link>
          </div>
          
          <div className="bg-white border border-stone-200 rounded-xl shadow-sm overflow-hidden divide-y divide-stone-100">
            {/* Mock Appointment Row */}
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-stone-100 flex items-center justify-center font-medium text-navy-900">
                  JD
                </div>
                <div>
                  <p className="font-medium text-navy-900">John Doe</p>
                  <p className="text-sm text-stone-500">Today, 2:30 PM • Annual Checkup</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                Confirmed
              </span>
            </div>
            {/* Mock Appointment Row */}
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-stone-100 flex items-center justify-center font-medium text-navy-900">
                  MS
                </div>
                <div>
                  <p className="font-medium text-navy-900">Mary Smith</p>
                  <p className="text-sm text-stone-500">Today, 4:00 PM • Follow up</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                Pending
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-serif text-navy-900">Quick Actions</h2>
          <div className="bg-white border border-stone-200 rounded-xl shadow-sm p-5 space-y-3">
            <Link href="/doctor/profile" className="block w-full">
              <Button variant="outline" className="w-full justify-start border-stone-200 hover:bg-stone-50 hover:text-navy-900 text-stone-700">
                Manage Availability
              </Button>
            </Link>
            <Link href="/doctor/profile" className="block w-full">
              <Button variant="outline" className="w-full justify-start border-stone-200 hover:bg-stone-50 hover:text-navy-900 text-stone-700">
                Edit Profile
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
