/**
 * In-memory mutable store — the single data source for all API routes.
 * API routes read/write here; they never import mock-data arrays directly.
 * Components never import from this file — they go through API routes.
 */
import { appointments as seedAppointments } from "./appointments";
import { doctors as seedDoctors } from "./doctors";
import { users as seedUsers } from "./users";
import { availabilitySlots as seedSlots, recurringAvailability as seedRecurring } from "./availability";
import { prescriptions as seedPrescriptions } from "./prescriptions";
import { reviews as seedReviews } from "./reviews";
import { notifications as seedNotifications } from "./notifications";

import type { Appointment } from "@/types/appointment";
import type { Doctor } from "@/types/doctor";
import type { User } from "@/types/user";
import type { AvailabilitySlot, RecurringAvailability } from "@/types/availability";
import type { Prescription } from "@/types/prescription";
import type { Review } from "@/types/review";
import type { Notification } from "@/types/notification";

// In Next.js dev mode the module is re-evaluated on each request in Server
// Components, but API routes are long-lived. For a mock store this is fine.
export const store = {
  appointments: [...seedAppointments] as Appointment[],
  doctors: [...seedDoctors] as Doctor[],
  users: [...seedUsers] as User[],
  slots: [...seedSlots] as AvailabilitySlot[],
  recurringAvailability: [...seedRecurring] as RecurringAvailability[],
  prescriptions: [...seedPrescriptions] as Prescription[],
  reviews: [...seedReviews] as Review[],
  notifications: [...seedNotifications] as Notification[],
  /** Registered doctors (populated at runtime via auth/register) */
  registeredDoctors: [] as Doctor[],
};
