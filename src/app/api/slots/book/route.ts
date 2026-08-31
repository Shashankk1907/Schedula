import { mockSlotsStore } from "@/lib/mock-data/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { doctorId, date, time } = body;

    if (!doctorId || !date || !time) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const key = `${doctorId}-${date}`;
    
    // If the slots exist in our memory store, we remove the booked one
    if (mockSlotsStore[key]) {
      mockSlotsStore[key] = mockSlotsStore[key].filter(slot => slot.startsAt !== time);
    } else {
      // If using fallback slots, we initialize the store with fallback minus booked slot
      const fallbackSlots = [
        { startsAt: `${date}T09:00:00Z`, durationMinutes: 30 },
        { startsAt: `${date}T10:30:00Z`, durationMinutes: 30 },
        { startsAt: `${date}T13:00:00Z`, durationMinutes: 30 },
      ];
      mockSlotsStore[key] = fallbackSlots.filter(slot => slot.startsAt !== time);
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
