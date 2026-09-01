import { store } from "@/lib/mock-data/store";
import type { Appointment } from "@/types/appointment";
import { z } from "zod";

const bookSlotSchema = z.object({
  doctorId: z.string().min(1, "Doctor ID is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  time: z.string().min(1, "Time is required"),
  reason: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = bookSlotSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: "Invalid payload format", details: result.error.format() },
        { status: 400 }
      );
    }

    const { doctorId, date, time, reason } = result.data;
    const timeOnly = time.includes("T") ? time.substring(11, 16) : time;
    const [h, m] = timeOnly.split(":").map(Number);
    const endH = m >= 30 ? (h + 1).toString().padStart(2, "0") : h.toString().padStart(2, "0");
    const endM = m >= 30 ? (m - 30).toString().padStart(2, "0") : (m + 30).toString().padStart(2, "0");
    const endTime = `${endH}:${endM}`;

    const doctor = store.doctors.find((d) => d.id === doctorId) || store.registeredDoctors.find((d) => d.id === doctorId);
    const now = new Date().toISOString();

    const appointment: Appointment = {
      id: "apt-" + Date.now(),
      doctorId,
      patientId: "user-001",
      availabilitySlotId: `slot-${doctorId}-${date}-${timeOnly.replace(":", "")}`,
      date,
      startTime: timeOnly,
      endTime,
      appointmentType: "in-person",
      status: "confirmed",
      reason: reason || "Consultation",
      createdAt: now,
      updatedAt: now,
      patient: { name: "Maya Patel", initials: "MP", age: 34 },
      clinician: doctor?.name || "Doctor",
      specialty: doctor?.specialty || "General Medicine",
    };

    store.appointments.push(appointment);

    return Response.json({ success: true, data: appointment });
  } catch {
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
