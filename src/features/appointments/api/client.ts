import { AvailableSlot } from "../types";

export async function getAvailableSlots(doctorId: string, date: string): Promise<AvailableSlot[]> {
  const response = await fetch(`/api/slots?doctorId=${doctorId}&date=${date}`);
  if (!response.ok) throw new Error("Unable to load slots");
  const body: { data: AvailableSlot[] } = await response.json();
  return body.data;
}

export async function bookAppointment(_doctorId: string, _date: string, _time: string, _reason: string): Promise<{ success: boolean }> {
  // Mock API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  return { success: true };
}
