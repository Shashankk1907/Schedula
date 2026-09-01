// Canonical availability domain contracts

export type SlotStatus = "available" | "booked" | "blocked";

export interface AvailabilitySlot {
  id: string;
  doctorId: string;
  date: string;       // "yyyy-MM-dd"
  startTime: string;  // "HH:mm"
  endTime: string;    // "HH:mm"
  status: SlotStatus;
}

/** Recurrence rule — do NOT generate thousands of individual slots eagerly */
export interface RecurringAvailability {
  id: string;
  doctorId: string;
  /** 0 = Sun, 1 = Mon … 6 = Sat */
  daysOfWeek: number[];
  startTime: string;  // "HH:mm"
  endTime: string;    // "HH:mm"
  startDate: string;  // "yyyy-MM-dd"
  endDate?: string;   // "yyyy-MM-dd" — open-ended if absent
}
