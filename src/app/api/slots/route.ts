import { store } from "@/lib/mock-data/store";
import type { AvailableSlot } from "@/features/appointments/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const date = searchParams.get("date");

  if (!doctorId || !date) {
    return Response.json({ error: "Missing doctorId or date" }, { status: 400 });
  }

  const existingSlots = store.slots.filter(
    (s) => s.doctorId === doctorId && s.date === date && s.status === "available"
  );

  if (existingSlots.length > 0) {
    const data: AvailableSlot[] = existingSlots.map((s) => ({
      startsAt: `${date}T${s.startTime}:00Z`,
      durationMinutes: 30,
      slotId: s.id,
    }));
    return Response.json({ data });
  }

  // Default fallback slots
  const fallbackSlots: AvailableSlot[] = [
    { startsAt: `${date}T09:00:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-0900` },
    { startsAt: `${date}T10:30:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-1030` },
    { startsAt: `${date}T13:00:00Z`, durationMinutes: 30, slotId: `slot-${doctorId}-${date}-1300` },
  ];

  return Response.json({ data: fallbackSlots });
}
