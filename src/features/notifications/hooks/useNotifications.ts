"use client";

import { useState, useEffect, useCallback } from "react";
import type { Notification } from "@/types/notification";
import { getNotifications, markNotificationRead, markAllNotificationsRead } from "../api/client";

export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const fetchNotifs = useCallback(async () => {
    if (!userId) {
      setStatus("ready");
      return;
    }
    try {
      const res = await getNotifications(userId);
      setNotifications(res.data);
      setUnreadCount(res.unreadCount);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [userId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchNotifs();
  }, [fetchNotifs]);

  const markRead = useCallback(async (id: string) => {
    // optimistic update
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
    try {
      await markNotificationRead(id);
    } catch {
      fetchNotifs();
    }
  }, [fetchNotifs]);

  const markAllRead = useCallback(async () => {
    if (!userId) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
    try {
      await markAllNotificationsRead(userId);
    } catch {
      fetchNotifs();
    }
  }, [userId, fetchNotifs]);

  return { notifications, unreadCount, status, refetch: fetchNotifs, markRead, markAllRead };
}
