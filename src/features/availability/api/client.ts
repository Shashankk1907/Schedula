import type { AvailabilitySlot, RecurringAvailability } from "@/types/availability";

export interface AvailabilityData {
  slots: AvailabilitySlot[];
  recurring: RecurringAvailability[];
}

export async function getAvailability(doctorId: string, date?: string): Promise<AvailabilityData> {
  const params = new URLSearchParams({ doctorId });
  if (date) params.set("date", date);
  const res = await fetch(`/api/availability?${params}`);
  if (!res.ok) throw new Error("Failed to load availability");
  const body = await res.json();
  return body.data as AvailabilityData;
}

export async function createAvailabilitySlot(payload: {
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
}): Promise<AvailabilitySlot> {
  const res = await fetch("/api/availability", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, type: "single" }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message ?? "Failed to create slot");
  }
  const body = await res.json();
  return body.data as AvailabilitySlot;
}

export async function createRecurringAvailability(payload: {
  doctorId: string;
  daysOfWeek: number[];
  startTime: string;
  endTime: string;
  startDate: string;
  endDate?: string;
}): Promise<RecurringAvailability> {
  const res = await fetch("/api/availability", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, type: "recurring" }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message ?? "Failed to create recurring availability");
  }
  const body = await res.json();
  return body.data as RecurringAvailability;
}

export async function deleteAvailability(id: string, type: "slot" | "recurring"): Promise<void> {
  const res = await fetch(`/api/availability?id=${id}&type=${type === "recurring" ? "recurring" : "slot"}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message ?? "Failed to delete");
  }
}
