import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return Response.json({ message: "Missing userId" }, { status: 400 });
  }

  const notifications = store.notifications.filter((n) => n.userId === userId);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return Response.json({ data: notifications, unreadCount });
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, markAllRead, userId } = body as { id?: string; markAllRead?: boolean; userId?: string };

    if (markAllRead && userId) {
      store.notifications
        .filter((n) => n.userId === userId)
        .forEach((n) => { n.read = true; });
      return Response.json({ data: { success: true } });
    }

    if (id) {
      const notif = store.notifications.find((n) => n.id === id);
      if (!notif) return Response.json({ message: "Not found" }, { status: 404 });
      notif.read = true;
      return Response.json({ data: notif });
    }

    return Response.json({ message: "Missing id or markAllRead" }, { status: 400 });
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
