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
        setDoctor(JSON.parse(stored));
      } catch {
        localStorage.removeItem("schedula_mock_doctor");
      }
    }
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

  const register = useCallback((data: any) => {
    if (memoryDoctors.some(d => d.about === data.email)) {
      throw new Error("An account with this email already exists.");
    }

    const newDoc: Doctor = {
      id: "dr_" + Date.now().toString(),
      name: data.name,
      initials: data.name.substring(0, 2).toUpperCase(),
      specialty: data.specialty,
      yearsExperience: parseInt(data.yearsExperience) || 0,
      focus: data.focus ? data.focus.split(",").map((s: string) => s.trim()) : [],
      education: data.education,
      nextAvailable: "Check Availability",
      about: data.email, // storing email in about for mock auth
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
