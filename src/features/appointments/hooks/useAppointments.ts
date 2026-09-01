"use client";

import { useState, useEffect, useCallback } from "react";
import { getAppointments, updateAppointmentStatus } from "../api/client";
import type { Appointment, AppointmentStatus } from "@/types/appointment";
import { isValidTransition } from "@/lib/constants/appointment";

interface UseAppointmentsOptions {
  doctorId?: string;
  patientId?: string;
  status?: AppointmentStatus;
}

export function useAppointments(options: UseAppointmentsOptions = {}) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const fetchAll = useCallback(async () => {
    setStatus("loading");
    try {
      const data = await getAppointments(options);
      setAppointments(data);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options.doctorId, options.patientId, options.status]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAll();
  }, [fetchAll]);

  const changeStatus = useCallback(
    async (id: string, newStatus: AppointmentStatus) => {
      const appointment = appointments.find((a) => a.id === id);
      if (!appointment) return;
      if (!isValidTransition(appointment.status, newStatus)) {
        throw new Error(`Cannot transition from ${appointment.status} to ${newStatus}`);
      }

      // Optimistic update
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
      );

      try {
        const updated = await updateAppointmentStatus(id, newStatus);
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? updated : a))
        );
      } catch (err) {
        // Rollback
        setAppointments((prev) =>
          prev.map((a) => (a.id === id ? appointment : a))
        );
        throw err;
      }
    },
    [appointments]
  );

  return { appointments, status, refetch: fetchAll, changeStatus };
}
