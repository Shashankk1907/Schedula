import { AvailableSlot } from "@/features/appointments/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const date = searchParams.get("date");

  if (!doctorId || !date) {
    return Response.json({ error: "Missing doctorId or date" }, { status: 400 });
  }

  // Generate some stable mock slots based on date
  const slots: AvailableSlot[] = [
    { startsAt: `${date}T09:00:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T10:30:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T13:00:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T14:30:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T16:00:00Z`, durationMinutes: 30 },
  ];

  return Response.json({ data: slots });
}
