import type { Notification } from "@/types/notification";

function iso(secondsAgo: number): string {
  return new Date(Date.now() - secondsAgo * 1000).toISOString();
}

export const notifications: Notification[] = [
  {
    id: "notif-001",
    userId: "user-001",
    type: "confirmation",
    title: "Appointment Confirmed",
    message: "Your appointment with Dr. Anika Rao on today at 9:30 AM has been confirmed.",
    appointmentId: "apt-1004",
    read: false,
    createdAt: iso(3600),
  },
  {
    id: "notif-002",
    userId: "user-001",
    type: "prescription",
    title: "Prescription Available",
    message: "Dr. Anika Rao has issued a prescription for your recent visit.",
    appointmentId: "apt-1001",
    read: false,
    createdAt: iso(86400 * 4),
  },
  {
    id: "notif-003",
    userId: "user-002",
    type: "reminder",
    title: "Appointment Reminder",
    message: "Your appointment with Dr. Priya Sharma is in 2 days.",
    appointmentId: "apt-1006",
    read: true,
    createdAt: iso(86400),
  },
  // Doctor notifications
  {
    id: "notif-101",
    userId: "dr-001",
    type: "booking",
    title: "New Appointment Booked",
    message: "Maya Patel has booked an appointment for today at 11:00 AM.",
    appointmentId: "apt-1005",
    read: false,
    createdAt: iso(1800),
  },
];
