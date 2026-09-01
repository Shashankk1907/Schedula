import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";
import type { Doctor } from "@/types/doctor";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  role: z.enum(["user", "doctor"]),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  specialty: z.string().min(2),
  qualification: z.string().min(2),
  experienceYears: z.number().int().min(0),
  phone: z.string().min(6),
  focus: z.array(z.string()).optional(),
  about: z.string().optional(),
  clinicName: z.string().optional(),
  consultationFee: z.number().optional(),
});

/** POST /api/auth — handles login and registration */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action?: string };

    if (action === "register") {
      const result = registerSchema.safeParse(body);
      if (!result.success) {
        return Response.json({ message: "Invalid registration data", code: "VALIDATION_ERROR" }, { status: 400 });
      }
      const { email, name, specialty, qualification, experienceYears, phone, focus, about, clinicName, consultationFee } = result.data;

      const allDoctors = [...store.doctors, ...store.registeredDoctors];
      if (allDoctors.some((d) => d.email === email)) {
        return Response.json({ message: "An account with this email already exists.", code: "EMAIL_CONFLICT" }, { status: 409 });
      }

      const newDoctor: Doctor = {
        id: "dr-" + Date.now(),
        name,
        email,
        initials: name.substring(0, 2).toUpperCase(),
        specialty,
        qualification,
        experienceYears,
        phone,
        focus: focus ?? [],
        about: about ?? "",
        clinicName,
        consultationFee,
      };

      store.registeredDoctors.push(newDoctor);
      return Response.json({ data: newDoctor }, { status: 201 });
    }

    if (action === "login") {
      const result = loginSchema.safeParse(body);
      if (!result.success) {
        return Response.json({ message: "Invalid login data", code: "VALIDATION_ERROR" }, { status: 400 });
      }

      if (result.data.role === "doctor") {
        const allDoctors = [...store.doctors, ...store.registeredDoctors];
        const doctor = allDoctors.find((d) => d.email === result.data.email);
        if (!doctor) {
          return Response.json({ message: "Invalid credentials or account does not exist.", code: "INVALID_CREDENTIALS" }, { status: 401 });
        }
        return Response.json({ data: { id: doctor.id, role: "doctor", name: doctor.name, email: doctor.email } });
      }

      if (result.data.role === "user") {
        const user = store.users.find((u) => u.email === result.data.email);
        if (!user) {
          // Auto-create user for demo
          const newUser = { id: "user-" + Date.now(), name: result.data.email.split("@")[0], email: result.data.email, role: "user" as const };
          store.users.push(newUser);
          return Response.json({ data: { id: newUser.id, role: "user", name: newUser.name, email: newUser.email } });
        }
        return Response.json({ data: { id: user.id, role: "user", name: user.name, email: user.email } });
      }
    }

    return Response.json({ message: "Unknown action" }, { status: 400 });
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
