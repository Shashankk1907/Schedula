import { mockSlotsStore } from "@/lib/mock-data/store";
import { z } from "zod";

const bookSlotSchema = z.object({
  doctorId: z.string().min(1, "Doctor ID is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  time: z.string().datetime("Invalid time format"),
  reason: z.string().min(1, "Reason is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = bookSlotSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: "Invalid payload format", details: result.error.format() },
        { status: 400 }
      );
    }

    const { doctorId, date, time } = result.data;
    const key = `${doctorId}-${date}`;
    
    // Check if slots exist in memory
    if (mockSlotsStore[key]) {
      const slotExists = mockSlotsStore[key].some(slot => slot.startsAt === time);
      if (!slotExists) {
        return Response.json({ error: "This slot is no longer available or was already booked." }, { status: 409 });
      }
      mockSlotsStore[key] = mockSlotsStore[key].filter(slot => slot.startsAt !== time);
    } else {
      // If using fallback slots, verify and initialize the store
      const fallbackSlots = [
        { startsAt: `${date}T09:00:00Z`, durationMinutes: 30 },
        { startsAt: `${date}T10:30:00Z`, durationMinutes: 30 },
        { startsAt: `${date}T13:00:00Z`, durationMinutes: 30 },
      ];
      const slotExists = fallbackSlots.some(slot => slot.startsAt === time);
      
      if (!slotExists) {
        return Response.json({ error: "This slot is no longer available or was already booked." }, { status: 409 });
      }
      
      mockSlotsStore[key] = fallbackSlots.filter(slot => slot.startsAt !== time);
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
