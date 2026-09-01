import type { Notification } from "@/types/notification";

export async function getNotifications(userId: string): Promise<{ data: Notification[]; unreadCount: number }> {
  const res = await fetch(`/api/notifications?userId=${userId}`);
  if (!res.ok) throw new Error("Failed to load notifications");
  return res.json();
}

export async function markNotificationRead(id: string): Promise<Notification> {
  const res = await fetch("/api/notifications", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
  if (!res.ok) throw new Error("Failed to update notification");
  const body = await res.json();
  return body.data;
}

export async function markAllNotificationsRead(userId: string): Promise<void> {
  const res = await fetch("/api/notifications", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, markAllRead: true }),
  });
  if (!res.ok) throw new Error("Failed to mark notifications read");
}
