// Canonical user domain contracts
export type UserRole = "user" | "doctor";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  dateOfBirth?: string;
}

/** The authenticated principal — produced by auth and consumed by portals */
export interface AuthUser {
  id: string;
  role: UserRole;
  name: string;
  email: string;
}
