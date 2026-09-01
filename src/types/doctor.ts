// Canonical doctor domain contract
export interface Doctor {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  qualification: string;
  experienceYears: number;
  phone: string;
  email: string;
  clinicName?: string;
  consultationFee?: number;
  profileImage?: string;
  focus: string[];
  about: string;
  /** Human-readable next-available hint, e.g. "Today · 2:30 PM" */
  nextAvailable?: string;
}
