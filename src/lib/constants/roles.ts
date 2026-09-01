import type { UserRole } from "@/types/user";

export const ROLES = {
  USER: "user" as UserRole,
  DOCTOR: "doctor" as UserRole,
} as const;
