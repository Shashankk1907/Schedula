"use client";

import { useState, useCallback, useEffect } from "react";
import { Doctor } from "../../doctors/types";

// In-memory array for demo purposes if localStorage fails
let memoryDoctors: Doctor[] = [];

export function useDoctorAuth() {
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("schedula_mock_doctor");
    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDoctor(JSON.parse(stored));
      } catch {
        localStorage.removeItem("schedula_mock_doctor");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    // Also load registered doctors list
    const storedDoctors = localStorage.getItem("schedula_registered_doctors");
    if (storedDoctors) {
      try {
        memoryDoctors = JSON.parse(storedDoctors);
      } catch {
        // ignore
      }
    }
    setIsInitializing(false);
  }, []);

  const login = useCallback((email: string) => {
    // Basic mock login: Check if registered
    const loggedInDoc = memoryDoctors.find((d) => d.about === email);
    if (!loggedInDoc) {
      throw new Error("Invalid credentials or account does not exist.");
    }

    localStorage.setItem("schedula_mock_doctor", JSON.stringify(loggedInDoc));
    setDoctor(loggedInDoc);
  }, []);

  const register = useCallback((data: Record<string, unknown>) => {
    // We expect data to have email, name, specialty, etc.
    // Cast it internally to avoid linting errors while keeping the interface generic.
    const payload = data as Record<string, string>;
    
    if (memoryDoctors.some(d => d.about === payload.email)) {
      throw new Error("An account with this email already exists.");
    }

    const newDoc: Doctor = {
      id: "dr_" + Date.now().toString(),
      name: payload.name,
      initials: payload.name.substring(0, 2).toUpperCase(),
      specialty: payload.specialty,
      yearsExperience: parseInt(payload.yearsExperience) || 0,
      focus: payload.focus ? payload.focus.split(",").map((s: string) => s.trim()) : [],
      education: payload.education,
      nextAvailable: "Check Availability",
      about: payload.email, // storing email in about for mock auth
    };
    memoryDoctors.push(newDoc);
    localStorage.setItem("schedula_registered_doctors", JSON.stringify(memoryDoctors));
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("schedula_mock_doctor");
    setDoctor(null);
  }, []);

  return { doctor, isInitializing, login, register, logout };
}
