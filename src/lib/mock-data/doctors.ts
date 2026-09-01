import type { Doctor } from "@/types/doctor";

export const doctors: Doctor[] = [
  {
    id: "dr-001",
    name: "Dr. Anika Rao",
    initials: "AR",
    specialty: "General Medicine",
    qualification: "MBBS, MD (Internal Medicine)",
    experienceYears: 12,
    phone: "+91 98765 43210",
    email: "anika.rao@schedula.dev",
    clinicName: "Rao Family Clinic",
    consultationFee: 800,
    focus: ["Preventive Care", "Chronic Disease Management", "Wellness"],
    about:
      "Dr. Anika Rao is a seasoned general physician with over 12 years of experience managing complex cases across all age groups. She emphasises evidence-based care and proactive patient education.",
    nextAvailable: "Today · 2:30 PM",
  },
  {
    id: "dr-002",
    name: "Dr. Martin Cole",
    initials: "MC",
    specialty: "Dermatology",
    qualification: "MBBS, MD (Dermatology), DNB",
    experienceYears: 8,
    phone: "+91 91234 56789",
    email: "martin.cole@schedula.dev",
    clinicName: "ClearSkin Centre",
    consultationFee: 1200,
    focus: ["Medical Dermatology", "Acne", "Psoriasis", "Skin Cancer Screening"],
    about:
      "Dr. Martin Cole specialises in diagnosing and treating a wide range of skin conditions. He combines the latest clinical protocols with a patient-first approach.",
    nextAvailable: "Tomorrow · 10:00 AM",
  },
  {
    id: "dr-003",
    name: "Dr. Priya Sharma",
    initials: "PS",
    specialty: "Cardiology",
    qualification: "MBBS, DM (Cardiology), FESC",
    experienceYears: 15,
    phone: "+91 99887 76655",
    email: "priya.sharma@schedula.dev",
    clinicName: "Heart & Vascular Institute",
    consultationFee: 1500,
    focus: ["Preventive Cardiology", "Hypertension", "Heart Failure"],
    about:
      "A Fellow of the European Society of Cardiology, Dr. Priya Sharma brings 15 years of interventional cardiology expertise to help patients manage heart health proactively.",
    nextAvailable: "Wed · 11:00 AM",
  },
];
