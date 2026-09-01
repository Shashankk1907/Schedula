import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";
import type { AvailabilitySlot, RecurringAvailability } from "@/types/availability";
import { z } from "zod";

const createSlotSchema = z.object({
  doctorId: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
});

const createRecurringSchema = z.object({
  doctorId: z.string().min(1),
  daysOfWeek: z.array(z.number().min(0).max(6)),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  type: z.literal("recurring"),
});

const schema = z.discriminatedUnion("type", [
  createSlotSchema.extend({ type: z.literal("single") }),
  createRecurringSchema,
]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const date = searchParams.get("date");

  if (!doctorId) {
    return Response.json({ message: "Missing doctorId" }, { status: 400 });
  }

  let slots = store.slots.filter((s) => s.doctorId === doctorId);
  if (date) slots = slots.filter((s) => s.date === date);

  const recurring = store.recurringAvailability.filter((r) => r.doctorId === doctorId);

  return Response.json({ data: { slots, recurring } });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return Response.json({ message: "Invalid payload", code: "VALIDATION_ERROR" }, { status: 400 });
    }

    if (result.data.type === "recurring") {
      const rec: RecurringAvailability = {
        id: "rec-" + Date.now(),
        doctorId: result.data.doctorId,
        daysOfWeek: result.data.daysOfWeek,
        startTime: result.data.startTime,
        endTime: result.data.endTime,
        startDate: result.data.startDate,
        endDate: result.data.endDate,
      };
      store.recurringAvailability.push(rec);
      return Response.json({ data: rec }, { status: 201 });
    } else {
      const slot: AvailabilitySlot = {
        id: "slot-" + Date.now(),
        doctorId: result.data.doctorId,
        date: result.data.date,
        startTime: result.data.startTime,
        endTime: result.data.endTime,
        status: "available",
      };
      store.slots.push(slot);
      return Response.json({ data: slot }, { status: 201 });
    }
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const type = searchParams.get("type"); // "slot" | "recurring"

  if (!id) {
    return Response.json({ message: "Missing id" }, { status: 400 });
  }

  if (type === "recurring") {
    const idx = store.recurringAvailability.findIndex((r) => r.id === id);
    if (idx === -1) return Response.json({ message: "Not found" }, { status: 404 });
    store.recurringAvailability.splice(idx, 1);
  } else {
    const idx = store.slots.findIndex((s) => s.id === id);
    if (idx === -1) return Response.json({ message: "Not found" }, { status: 404 });
    if (store.slots[idx].status === "booked") {
      return Response.json({ message: "Cannot delete a booked slot" }, { status: 409 });
    }
    store.slots.splice(idx, 1);
  }

  return Response.json({ data: { success: true } });
}
