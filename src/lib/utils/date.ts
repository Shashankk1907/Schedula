import { format, parseISO, isPast, isSameDay as fnsIsSameDay, startOfWeek, endOfWeek } from "date-fns";

// Shared date utilities — only add here when genuinely cross-feature.
// Feature-specific logic stays in features/*/utils/

export function formatAppointmentDate(isoDate: string): string {
  return format(parseISO(isoDate), "EEEE, d MMMM yyyy");
}

export function formatAppointmentTime(time: string): string {
  // time is "HH:mm"
  const [h, m] = time.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return format(d, "h:mm a");
}

export function isPastAppointment(date: string, endTime: string): boolean {
  const [h, m] = endTime.split(":").map(Number);
  const dt = parseISO(date);
  dt.setHours(h, m, 0, 0);
  return isPast(dt);
}

export function isSameDay(date1: string, date2: string): boolean {
  return fnsIsSameDay(parseISO(date1), parseISO(date2));
}

export function getWeekRange(referenceDate: Date): { start: Date; end: Date } {
  return {
    start: startOfWeek(referenceDate, { weekStartsOn: 1 }),
    end: endOfWeek(referenceDate, { weekStartsOn: 1 }),
  };
}
