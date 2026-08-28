export interface Doctor {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  yearsExperience: number;
  focus: string[];
  education: string;
  about: string;
  /** Human-readable next-available hint, e.g. "Today · 2:30 PM" */
  nextAvailable: string;
}
