import { Doctor } from "@/features/doctors/types";

export const doctors: Doctor[] = [
  {
    id: "dr_1",
    name: "Dr. Sarah Chen",
    initials: "SC",
    specialty: "Primary Care & Internal Medicine",
    yearsExperience: 15,
    focus: ["Preventative Care", "Women's Health", "Chronic Disease Management"],
    education: "MD, UCSF School of Medicine",
    nextAvailable: "Today · 2:30 PM",
    about:
      "Dr. Chen is a board-certified internist with over 15 years of experience in preventative care. She believes in treating the whole patient and taking the time to understand each individual's unique health context.",
  },
  {
    id: "dr_2",
    name: "Dr. Marcus Thorne",
    initials: "MT",
    specialty: "Cardiology",
    yearsExperience: 12,
    focus: ["Preventative Cardiology", "Echocardiography", "Hypertension"],
    education: "MD, Johns Hopkins University",
    nextAvailable: "Today · 4:00 PM",
    about:
      "Dr. Thorne specializes in non-invasive cardiology and has a clinical interest in early detection of cardiovascular disease. He works closely with patients to develop sustainable lifestyle interventions.",
  },
  {
    id: "dr_3",
    name: "Dr. Elena Rodriguez",
    initials: "ER",
    specialty: "Dermatology",
    yearsExperience: 9,
    focus: ["Medical Dermatology", "Skin Cancer Screening", "Acne"],
    education: "MD, Stanford University",
    nextAvailable: "Tomorrow · 9:00 AM",
    about:
      "Dr. Rodriguez provides comprehensive medical dermatological care. She is particularly focused on proactive skin cancer screenings and treating complex adult acne conditions with evidence-based therapies.",
  },
];
