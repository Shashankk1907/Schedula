import type { Doctor } from "@/types/doctor";

export async function getDoctors(): Promise<Doctor[]> {
  const response = await fetch("/api/doctors");
  if (!response.ok) throw new Error("Unable to load doctors");
  const body: { data: Doctor[] } = await response.json();
  return body.data;
}

export async function getDoctor(id: string): Promise<Doctor> {
  const response = await fetch(`/api/doctors?id=${id}`);
  if (!response.ok) throw new Error("Doctor not found");
  const body: { data: Doctor } = await response.json();
  return body.data;
}
