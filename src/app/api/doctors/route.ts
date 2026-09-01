import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const doctor = store.doctors.find((d) => d.id === id) ?? store.registeredDoctors.find((d) => d.id === id);
    if (!doctor) {
      return Response.json({ message: "Doctor not found", code: "NOT_FOUND" }, { status: 404 });
    }
    return Response.json({ data: doctor });
  }

  return Response.json({ data: [...store.doctors, ...store.registeredDoctors] });
}
