import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";
import { isValidTransition } from "@/lib/constants/appointment";
import type { AppointmentStatus } from "@/types/appointment";
import { z } from "zod";

const patchSchema = z.object({
  status: z.enum(["pending", "confirmed", "upcoming", "completed", "cancelled", "missed"]),
});

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const appointment = store.appointments.find((a) => a.id === id);
  if (!appointment) {
    return Response.json({ message: "Appointment not found", code: "NOT_FOUND" }, { status: 404 });
  }
  return Response.json({ data: appointment });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const result = patchSchema.safeParse(body);

    if (!result.success) {
      return Response.json({ message: "Invalid status", code: "VALIDATION_ERROR" }, { status: 400 });
    }

    const appointment = store.appointments.find((a) => a.id === id);
    if (!appointment) {
      return Response.json({ message: "Appointment not found", code: "NOT_FOUND" }, { status: 404 });
    }

    const newStatus = result.data.status as AppointmentStatus;
    if (!isValidTransition(appointment.status, newStatus)) {
      return Response.json(
        {
          message: `Cannot transition from ${appointment.status} to ${newStatus}`,
          code: "INVALID_TRANSITION",
        },
        { status: 422 }
      );
    }

    appointment.status = newStatus;
    appointment.updatedAt = new Date().toISOString();

    // Free up slot if cancelled
    if (newStatus === "cancelled" && appointment.availabilitySlotId) {
      const slot = store.slots.find((s) => s.id === appointment.availabilitySlotId);
      if (slot) slot.status = "available";
    }

    return Response.json({ data: appointment });
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
