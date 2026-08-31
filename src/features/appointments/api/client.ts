import { AvailableSlot } from "../types";

export async function getAvailableSlots(doctorId: string, date: string): Promise<AvailableSlot[]> {
  const response = await fetch(`/api/slots?doctorId=${doctorId}&date=${date}`);
  if (!response.ok) throw new Error("Unable to load slots");
  const body: { data: AvailableSlot[] } = await response.json();
  return body.data;
}

export async function bookAppointment(doctorId: string, date: string, time: string, reason: string): Promise<{ success: boolean }> {
  const response = await fetch("/api/slots/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ doctorId, date, time, reason }),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || "Failed to book appointment");
  }
  return { success: true };
}
