import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const appointmentId = searchParams.get("appointmentId");
  const patientId = searchParams.get("patientId");

  let prescriptions = [...store.prescriptions];
  if (appointmentId) prescriptions = prescriptions.filter((p) => p.appointmentId === appointmentId);
  if (patientId) prescriptions = prescriptions.filter((p) => p.patientId === patientId);

  return Response.json({ data: prescriptions });
}
