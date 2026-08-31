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
    // Basic mock login: Check if registered, else dummy
    let loggedInDoc = memoryDoctors.find((d) => d.about === email); // using 'about' field as email hack for now if needed, or better define email field
    if (!loggedInDoc) {
      // Mock one if doesn't exist
      loggedInDoc = {
        id: "dr_" + Date.now().toString(),
        name: email.split("@")[0].replace(/[._]/g, " "),
        initials: email.substring(0, 2).toUpperCase(),
        specialty: "General Practice",
        yearsExperience: 5,
        focus: ["General Care"],
        education: "MD",
        nextAvailable: "Today",
        about: email, // hack to store email
      };
    }

    localStorage.setItem("schedula_mock_doctor", JSON.stringify(loggedInDoc));
    setDoctor(loggedInDoc);
  }, []);

  const register = useCallback((data: any) => {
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
