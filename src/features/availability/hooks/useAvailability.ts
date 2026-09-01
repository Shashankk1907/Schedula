"use client";

import { useState, useEffect, useCallback } from "react";
import { getAvailability, createAvailabilitySlot, createRecurringAvailability, deleteAvailability, type AvailabilityData } from "../api/client";

export function useAvailability(doctorId: string | undefined, date?: string) {
  const [data, setData] = useState<AvailabilityData>({ slots: [], recurring: [] });
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const fetch = useCallback(async () => {
    if (!doctorId) return;
    setStatus("loading");
    try {
      const result = await getAvailability(doctorId, date);
      setData(result);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [doctorId, date]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetch();
  }, [fetch]);

  const addSlot = useCallback(async (payload: { date: string; startTime: string; endTime: string }) => {
    if (!doctorId) return;
    const slot = await createAvailabilitySlot({ ...payload, doctorId });
    setData((prev) => ({ ...prev, slots: [...prev.slots, slot] }));
    return slot;
  }, [doctorId]);

  const addRecurring = useCallback(async (payload: {
    daysOfWeek: number[];
    startTime: string;
    endTime: string;
    startDate: string;
    endDate?: string;
  }) => {
    if (!doctorId) return;
    const rec = await createRecurringAvailability({ ...payload, doctorId });
    setData((prev) => ({ ...prev, recurring: [...prev.recurring, rec] }));
    return rec;
  }, [doctorId]);

  const removeSlot = useCallback(async (id: string) => {
    await deleteAvailability(id, "slot");
    setData((prev) => ({ ...prev, slots: prev.slots.filter((s) => s.id !== id) }));
  }, []);

  const removeRecurring = useCallback(async (id: string) => {
    await deleteAvailability(id, "recurring");
    setData((prev) => ({ ...prev, recurring: prev.recurring.filter((r) => r.id !== id) }));
  }, []);

  return { data, status, refetch: fetch, addSlot, addRecurring, removeSlot, removeRecurring };
}
