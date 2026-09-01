import type { Prescription } from "@/types/prescription";

export async function getPrescriptions(params: {
  appointmentId?: string;
  patientId?: string;
}): Promise<Prescription[]> {
  const query = new URLSearchParams();
  if (params.appointmentId) query.set("appointmentId", params.appointmentId);
  if (params.patientId) query.set("patientId", params.patientId);

  const res = await fetch(`/api/prescriptions?${query}`);
  if (!res.ok) throw new Error("Failed to load prescriptions");
  const body = await res.json();
  return body.data;
}
