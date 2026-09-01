import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";
import type { Appointment, AppointmentStatus } from "@/types/appointment";
import { z } from "zod";

const createSchema = z.object({
  doctorId: z.string().min(1),
  patientId: z.string().min(1),
  availabilitySlotId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  appointmentType: z.enum(["online", "in-person"]),
  reason: z.string().min(1),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const patientId = searchParams.get("patientId");
  const status = searchParams.get("status") as AppointmentStatus | null;

  let results = [...store.appointments];

  if (doctorId) results = results.filter((a) => a.doctorId === doctorId);
  if (patientId) results = results.filter((a) => a.patientId === patientId);
  if (status) results = results.filter((a) => a.status === status);

  return Response.json({ data: results, total: results.length });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = createSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { message: "Invalid request payload", code: "VALIDATION_ERROR" },
        { status: 400 }
      );
    }

    const payload = result.data;

    // Check slot still available (no double booking)
    const slot = store.slots.find((s) => s.id === payload.availabilitySlotId);
    if (!slot) {
      return Response.json({ message: "Slot not found", code: "NOT_FOUND" }, { status: 404 });
    }
    if (slot.status !== "available") {
      return Response.json(
        { message: "Slot is no longer available", code: "SLOT_CONFLICT" },
        { status: 409 }
      );
    }

    const doctor = store.doctors.find((d) => d.id === payload.doctorId) ?? store.registeredDoctors.find((d) => d.id === payload.doctorId);
    const user = store.users.find((u) => u.id === payload.patientId);

    const now = new Date().toISOString();
    const newAppointment: Appointment = {
      id: "apt-" + Date.now(),
      ...payload,
      status: "pending",
      createdAt: now,
      updatedAt: now,
      patient: user
        ? {
            name: user.name,
            initials: user.name.substring(0, 2).toUpperCase(),
            email: user.email,
            phone: user.phone,
          }
        : undefined,
      clinician: doctor?.name,
      specialty: doctor?.specialty,
    };

    store.appointments.push(newAppointment);
    // Mark slot as booked
    slot.status = "booked";

    return Response.json({ data: newAppointment }, { status: 201 });
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}