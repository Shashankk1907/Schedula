"use client";

import { useState, useCallback, useEffect } from "react";
import type { Doctor } from "@/types/doctor";

const STORAGE_KEY = "schedula_doctor_session";

export function useDoctorAuth() {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDoctor(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsInitializing(false);
  }, []);

  /**
   * Login via the /api/auth route. Returns the authenticated Doctor.
   * Throws on invalid credentials.
   */
  const login = useCallback(async (email: string): Promise<Doctor> => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email, role: "doctor" }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.message ?? "Invalid credentials or account does not exist.");
    }

    const doctorId = data.data.id;
    const doctorRes = await fetch(`/api/doctors?id=${doctorId}`);
    const doctorData = await doctorRes.json();
    const fullDoctor: Doctor = doctorData.data;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(fullDoctor));
    setDoctor(fullDoctor);
    return fullDoctor;
  }, []);

  /**
   * Register a new doctor via the /api/auth route.
   */
  const register = useCallback(async (payload: Record<string, unknown>): Promise<void> => {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "register", ...payload }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.message ?? "Registration failed.");
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setDoctor(null);
  }, []);

  return { doctor, isInitializing, login, register, logout };
}
