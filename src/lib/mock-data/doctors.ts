import { Doctor } from "@/features/doctors/types";

export const doctors: Doctor[] = [
  {
    id: "dr_1",
    name: "Dr. Sarah Chen",
    initials: "SC",
    specialty: "Primary Care & Internal Medicine",
    focus: ["Preventative Care", "Women's Health", "Chronic Disease Management"],
    education: "MD, UCSF School of Medicine",
    about: "Dr. Chen is a board-certified internist with over 15 years of experience in preventative care. She believes in treating the whole patient and taking the time to understand each individual's unique health context.",
  },
  {
    id: "dr_2",
    name: "Dr. Marcus Thorne",
    initials: "MT",
    specialty: "Cardiology",
    focus: ["Preventative Cardiology", "Echocardiography", "Hypertension"],
    education: "MD, Johns Hopkins University",
    about: "Dr. Thorne specializes in non-invasive cardiology and has a clinical interest in early detection of cardiovascular disease. He works closely with patients to develop sustainable lifestyle interventions.",
  },
  {
    id: "dr_3",
    name: "Dr. Elena Rodriguez",
    initials: "ER",
    specialty: "Dermatology",
    focus: ["Medical Dermatology", "Skin Cancer Screening", "Acne"],
    education: "MD, Stanford University",
    about: "Dr. Rodriguez provides comprehensive medical dermatological care. She is particularly focused on proactive skin cancer screenings and treating complex adult acne conditions with evidence-based therapies.",
  }
];
