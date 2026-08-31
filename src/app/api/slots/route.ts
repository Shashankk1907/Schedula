import { AvailableSlot } from "@/features/appointments/types";
import { mockSlotsStore } from "@/lib/mock-data/store";
import { z } from "zod";

const postSlotsSchema = z.object({
  doctorId: z.string().min(1, "Doctor ID is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  slots: z.array(
    z.object({
      startsAt: z.string().datetime(),
      durationMinutes: z.number().positive(),
    })
  ),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const date = searchParams.get("date");

  if (!doctorId || !date) {
    return Response.json({ error: "Missing doctorId or date" }, { status: 400 });
  }

  const key = `${doctorId}-${date}`;
  
  if (mockSlotsStore[key]) {
    return Response.json({ data: mockSlotsStore[key] });
  }

  // Default fallback mock slots for the starter template
  const fallbackSlots: AvailableSlot[] = [
    { startsAt: `${date}T09:00:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T10:30:00Z`, durationMinutes: 30 },
    { startsAt: `${date}T13:00:00Z`, durationMinutes: 30 },
  ];

  return Response.json({ data: fallbackSlots });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = postSlotsSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: "Invalid payload format", details: result.error.format() },
        { status: 400 }
      );
    }

    const { doctorId, date, slots } = result.data;
    const key = `${doctorId}-${date}`;
    mockSlotsStore[key] = slots;

    return Response.json({ success: true, data: mockSlotsStore[key] });
  } catch (error) {
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
