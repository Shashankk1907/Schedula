"use client";

import { useState, useEffect, useCallback } from "react";
import type { Prescription } from "@/types/prescription";
import { getPrescriptions } from "../api/client";

export function usePrescriptions(params: { appointmentId?: string; patientId?: string } = {}) {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const fetchRx = useCallback(async () => {
    try {
      const data = await getPrescriptions(params);
      setPrescriptions(data);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.appointmentId, params.patientId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRx();
  }, [fetchRx]);

  return { prescriptions, status, refetch: fetchRx };
}
