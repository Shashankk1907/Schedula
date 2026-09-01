"use client";

import { useState } from "react";
import { Bell, CheckCircle2, Clock, Calendar, FileText, XCircle, AlertCircle } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { Button } from "@/components/ui/Button";
import { useNotifications } from "../hooks/useNotifications";
import type { NotificationType } from "@/types/notification";

interface Props {
  userId?: string;
}

export function NotificationDropdown({ userId = "user-001" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications(userId);

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case "booking":
      case "confirmation":
        return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
      case "reminder":
        return <Clock className="w-4 h-4 text-blue-600" />;
      case "reschedule":
        return <Calendar className="w-4 h-4 text-amber-600" />;
      case "cancellation":
        return <XCircle className="w-4 h-4 text-red-600" />;
      case "prescription":
        return <FileText className="w-4 h-4 text-purple-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-stone-600" />;
    }
  };

  const getBgColor = (type: NotificationType) => {
    switch (type) {
      case "booking":
      case "confirmation":
        return "bg-emerald-50";
      case "reminder":
        return "bg-blue-50";
      case "reschedule":
        return "bg-amber-50";
      case "cancellation":
        return "bg-red-50";
      case "prescription":
        return "bg-purple-50";
      default:
        return "bg-stone-50";
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-stone-500 hover:text-navy-900 rounded-full hover:bg-stone-100 transition-colors focus:outline-none"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-stone-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between p-4 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-navy-900">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs text-stone-500 hover:text-navy-900 transition-colors"
                >
                  Mark all as read
                </button>
              )}
            </div>

            <div className="divide-y divide-stone-50 max-h-[380px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-stone-400 text-sm">
                  No notifications yet.
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markRead(n.id)}
                    className={`p-4 hover:bg-stone-50/80 transition-colors cursor-pointer flex gap-3 ${
                      !n.read ? "bg-stone-50/40" : ""
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${getBgColor(
                        n.type
                      )}`}
                    >
                      {getIcon(n.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p
                          className={`text-sm font-medium leading-none truncate ${
                            !n.read ? "text-navy-900" : "text-stone-600"
                          }`}
                        >
                          {n.title}
                        </p>
                        <span className="text-[10px] text-stone-400 shrink-0">
                          {formatDistanceToNow(parseISO(n.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">
                        {n.message}
                      </p>
                    </div>
                    {!n.read && (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 self-center" />
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="p-3 border-t border-stone-100 bg-stone-50 text-center">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-xs text-stone-500 hover:text-navy-900"
                onClick={() => setIsOpen(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
