import type { AvailabilitySlot, RecurringAvailability } from "@/types/availability";

function dateOnly(dayOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  return d.toISOString().slice(0, 10);
}

export const availabilitySlots: AvailabilitySlot[] = [
  // Dr. Rao — today
  { id: "slot-101", doctorId: "dr-001", date: dateOnly(0), startTime: "09:00", endTime: "09:30", status: "booked" },
  { id: "slot-102", doctorId: "dr-001", date: dateOnly(0), startTime: "09:30", endTime: "10:00", status: "available" },
  { id: "slot-103", doctorId: "dr-001", date: dateOnly(0), startTime: "10:00", endTime: "10:30", status: "booked" },
  { id: "slot-104", doctorId: "dr-001", date: dateOnly(0), startTime: "10:30", endTime: "11:00", status: "available" },
  { id: "slot-105", doctorId: "dr-001", date: dateOnly(0), startTime: "11:00", endTime: "11:30", status: "available" },
  { id: "slot-106", doctorId: "dr-001", date: dateOnly(0), startTime: "14:00", endTime: "14:30", status: "available" },
  // Dr. Rao — tomorrow
  { id: "slot-110", doctorId: "dr-001", date: dateOnly(1), startTime: "09:00", endTime: "09:30", status: "available" },
  { id: "slot-111", doctorId: "dr-001", date: dateOnly(1), startTime: "09:30", endTime: "10:00", status: "available" },
  { id: "slot-112", doctorId: "dr-001", date: dateOnly(1), startTime: "10:00", endTime: "10:30", status: "available" },
  // Dr. Cole
  { id: "slot-201", doctorId: "dr-002", date: dateOnly(1), startTime: "10:00", endTime: "10:30", status: "available" },
  { id: "slot-202", doctorId: "dr-002", date: dateOnly(1), startTime: "10:30", endTime: "11:00", status: "available" },
  { id: "slot-203", doctorId: "dr-002", date: dateOnly(1), startTime: "11:00", endTime: "11:30", status: "available" },
  { id: "slot-204", doctorId: "dr-002", date: dateOnly(2), startTime: "14:00", endTime: "14:30", status: "available" },
  // Dr. Sharma
  { id: "slot-301", doctorId: "dr-003", date: dateOnly(2), startTime: "11:00", endTime: "11:30", status: "available" },
  { id: "slot-302", doctorId: "dr-003", date: dateOnly(2), startTime: "11:30", endTime: "12:00", status: "available" },
  { id: "slot-303", doctorId: "dr-003", date: dateOnly(3), startTime: "14:00", endTime: "14:30", status: "available" },
];

export const recurringAvailability: RecurringAvailability[] = [
  {
    id: "rec-001",
    doctorId: "dr-001",
    daysOfWeek: [1, 2, 3, 4, 5], // Mon–Fri
    startTime: "09:00",
    endTime: "12:00",
    startDate: dateOnly(-30),
  },
  {
    id: "rec-002",
    doctorId: "dr-001",
    daysOfWeek: [1, 2, 3, 4, 5],
    startTime: "14:00",
    endTime: "17:00",
    startDate: dateOnly(-30),
  },
  {
    id: "rec-003",
    doctorId: "dr-002",
    daysOfWeek: [1, 3, 5], // Mon, Wed, Fri
    startTime: "10:00",
    endTime: "15:00",
    startDate: dateOnly(-30),
  },
  {
    id: "rec-004",
    doctorId: "dr-003",
    daysOfWeek: [2, 4], // Tue, Thu
    startTime: "11:00",
    endTime: "16:00",
    startDate: dateOnly(-30),
  },
];
