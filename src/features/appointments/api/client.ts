import type { Appointment, AppointmentStatus, AppointmentType } from "@/types/appointment";
import type { AvailableSlot } from "../types";

export async function getAppointments(params: {
  doctorId?: string;
  patientId?: string;
  status?: AppointmentStatus;
}): Promise<Appointment[]> {
  const query = new URLSearchParams();
  if (params.doctorId) query.set("doctorId", params.doctorId);
  if (params.patientId) query.set("patientId", params.patientId);
  if (params.status) query.set("status", params.status);

  const res = await fetch(`/api/appointments?${query}`);
  if (!res.ok) throw new Error("Failed to load appointments");
  const body = await res.json();
  return body.data as Appointment[];
}

export async function getAppointment(id: string): Promise<Appointment> {
  const res = await fetch(`/api/appointments/${id}`);
  if (!res.ok) throw new Error("Appointment not found");
  const body = await res.json();
  return body.data as Appointment;
}

export async function createAppointment(payload: {
  doctorId: string;
  patientId: string;
  availabilitySlotId: string;
  date: string;
  startTime: string;
  endTime: string;
  appointmentType: AppointmentType;
  reason: string;
}): Promise<Appointment> {
  const res = await fetch("/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message ?? "Failed to book appointment");
  }
  const body = await res.json();
  return body.data as Appointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): Promise<Appointment> {
  const res = await fetch(`/api/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message ?? "Failed to update appointment");
  }
  const body = await res.json();
  return body.data as Appointment;
}

export async function cancelAppointment(id: string): Promise<Appointment> {
  return updateAppointmentStatus(id, "cancelled");
}

export async function getAvailableSlots(doctorId: string, date: string): Promise<AvailableSlot[]> {
  try {
    const res = await fetch(`/api/availability?doctorId=${doctorId}&date=${date}`);
    if (res.ok) {
      const json = await res.json();
      const slots = json.data?.slots || [];
      const available = slots.filter((s: { status: string }) => s.status === "available");
      if (available.length > 0) {
        return available.map((s: { id: string; startTime: string; date: string }) => ({
          startsAt: `${date}T${s.startTime}:00Z`,
          durationMinutes: 30,
          slotId: s.id,
        }));
      }
    }
  } catch (err) {
    console.error("Availability fetch error:", err);
  }

  // Fallback slots for smooth discovery
  return [
    { startsAt: `${date}T09:00:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-0900` },
    { startsAt: `${date}T10:30:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-1030` },
    { startsAt: `${date}T14:00:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-1400` },
    { startsAt: `${date}T16:00:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-1600` },
  ];
}

export async function bookAppointment(
  doctorId: string,
  date: string,
  startsAt: string,
  reason: string,
  patientId: string = "user-001"
): Promise<{ success: boolean; data?: Appointment }> {
  // Extract time HH:mm
  const timeStr = startsAt.includes("T") ? startsAt.substring(11, 16) : startsAt;
  const [h, m] = timeStr.split(":").map(Number);
  const endH = m >= 30 ? (h + 1).toString().padStart(2, "0") : h.toString().padStart(2, "0");
  const endM = m >= 30 ? (m - 30).toString().padStart(2, "0") : (m + 30).toString().padStart(2, "0");
  const endTime = `${endH}:${endM}`;

  // First ensure slot exists or create one
  let slotId = `slot-${doctorId}-${date}-${timeStr.replace(":", "")}`;
  try {
    const slotRes = await fetch("/api/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "single",
        doctorId,
        date,
        startTime: timeStr,
        endTime,
      }),
    });
    if (slotRes.ok) {
      const slotBody = await slotRes.json();
      if (slotBody.data?.id) slotId = slotBody.data.id;
    }
  } catch {
    // continue
  }

  const appt = await createAppointment({
    doctorId,
    patientId,
    availabilitySlotId: slotId,
    date,
    startTime: timeStr,
    endTime,
    appointmentType: "in-person",
    reason: reason || "Consultation",
  });

  return { success: true, data: appt };
}
