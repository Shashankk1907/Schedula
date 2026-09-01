"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDoctorAuth } from "../hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BlurText } from "@/components/ui/BlurText";
import { z } from "zod";

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .regex(
      /^[A-Za-z\s.'-]+$/,
      "Name can only contain letters, spaces, apostrophes, periods, and hyphens"
    ),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters long"),

  specialty: z
    .string()
    .trim()
    .min(2, "Specialty is required")
    .regex(
      /^[A-Za-z\s&-]+$/,
      "Specialty can only contain letters, spaces, hyphens, and &"
    ),

  yearsExperience: z.coerce
    .number({
      message: "Years of experience must be a number",
    })
    .int("Years of experience must be a whole number")
    .min(0, "Years of experience cannot be negative")
    .max(70, "Please enter a valid number of years")
    .default(0),

  education: z
    .string()
    .trim()
    .min(2, "Please enter your education")
    .max(200, "Education is too long")
    .optional(),

  focus: z
    .string()
    .trim()
    .min(2, "Please enter your area of focus")
    .max(200, "Focus is too long")
    .optional(),
});


export function DoctorRegisterForm() {
  const router = useRouter();
  const { register } = useDoctorAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "",
    yearsExperience: "",
    education: "",
    focus: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: "" }));
    }
    setGlobalError("");
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setGlobalError("");

    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        name: result.data.name.startsWith("Dr.") ? result.data.name : `Dr. ${result.data.name}`,
        email: result.data.email,
        specialty: result.data.specialty,
        qualification: result.data.education ?? result.data.specialty,
        experienceYears: result.data.yearsExperience,
        phone: "+00 00000 00000", // placeholder — profile can be updated later
        focus: result.data.focus ? result.data.focus.split(",").map((s) => s.trim()) : [],
        about: "",
      });
      router.push("/doctor/login");
    } catch (err: unknown) {
      const error = err as Error;
      setGlobalError(error.message || "Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row">
      {/* Editorial left panel */}
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-between border-r border-stone-200 min-h-[40vh] md:min-h-screen">
        <p className="text-2xl font-serif italic tracking-tight text-navy-900">Schedula.</p>
        <div>
          <h2 className="text-4xl md:text-5xl font-serif text-navy-900 leading-tight mb-6 max-w-lg">
            <BlurText text="Join the network." />
            <BlurText text="Elevate patient care." />
          </h2>
          <p className="text-base text-stone-500 max-w-md leading-relaxed">
            Expand your practice, streamline your appointments, and provide a seamless experience for your patients.
          </p>
        </div>
        <p className="text-xs text-stone-400 tracking-wide uppercase">
          Empowering your practice.
        </p>
      </div>

      {/* Sign-in right panel */}
      <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white overflow-y-auto">
        <div className="max-w-xl w-full mx-auto py-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-serif text-navy-900 mb-2">Doctor Registration</h3>
            <p className="text-sm text-stone-500">Join our network to manage patients and appointments.</p>
          </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {globalError && (
          <div role="alert" className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
            {globalError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-navy-900">
              Full Name
            </label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Sarah Chen"
              error={!!errors.name}
            />
            {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-navy-900">
              Email address
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="dr.chen@clinic.com"
              error={!!errors.email}
            />
            {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-navy-900">
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              error={!!errors.password}
            />
            {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="specialty" className="block text-sm font-medium text-navy-900">
              Specialty
            </label>
            <Input
              id="specialty"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              placeholder="e.g. Cardiology"
              error={!!errors.specialty}
            />
            {errors.specialty && <p className="text-sm text-red-600">{errors.specialty}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="yearsExperience" className="block text-sm font-medium text-navy-900">
              Years of Experience
            </label>
            <Input
              id="yearsExperience"
              name="yearsExperience"
              type="number"
              min="0"
              value={formData.yearsExperience}
              onChange={handleChange}
              placeholder="e.g. 15"
              error={!!errors.yearsExperience}
            />
            {errors.yearsExperience && <p className="text-sm text-red-600">{errors.yearsExperience}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="education" className="block text-sm font-medium text-navy-900">
              Education
            </label>
            <Input
              id="education"
              name="education"
              value={formData.education}
              onChange={handleChange}
              placeholder="e.g. MD, Stanford"
              error={!!errors.education}
            />
            {errors.education && <p className="text-sm text-red-600">{errors.education}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="focus" className="block text-sm font-medium text-navy-900">
            Clinical Focus (comma separated)
          </label>
          <Input
            id="focus"
            name="focus"
            value={formData.focus}
            onChange={handleChange}
            placeholder="e.g. Preventative Care, Hypertension"
            error={!!errors.focus}
          />
          {errors.focus && <p className="text-sm text-red-600">{errors.focus}</p>}
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account…" : "Complete Registration"}
          </Button>
        </div>
      </form>
      
      <div className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <a href="/doctor/login" className="text-navy-900 hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900">
          Sign in here
        </a>
      </div>
        </div>
      </div>
    </div>
  );
}
