"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDoctorAuth } from "../hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BlurText } from "@/components/ui/BlurText";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export function DoctorLoginForm() {
  const router = useRouter();
  const { login } = useDoctorAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalError, setGlobalError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear field error when typing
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

    const result = loginSchema.safeParse(formData);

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
      await login(formData.email);
      router.push("/doctor/dashboard");
    } catch (err: unknown) {
      const error = err as Error;
      setGlobalError(error.message || "Failed to sign in. Please try again.");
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
            <BlurText text="Welcome back, Doctor." />
          </h2>
          <p className="text-base text-stone-500 max-w-md leading-relaxed">
            Manage your schedule, connect with patients, and deliver exceptional care.
          </p>
        </div>
        <p className="text-xs text-stone-400 tracking-wide uppercase">
          Empowering your practice.
        </p>
      </div>

      {/* Sign-in right panel */}
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-white">
        <div className="max-w-md w-full mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-serif text-navy-900 mb-2">Doctor Login</h3>
            <p className="text-sm text-stone-500">Sign in to manage your appointments and schedule.</p>
          </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {globalError && (
          <div role="alert" className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
            {globalError}
          </div>
        )}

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
            placeholder="dr.smith@clinic.com"
            autoComplete="email"
            error={!!errors.email}
            aria-invalid={!!errors.email}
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
            aria-invalid={!!errors.password}
          />
          {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in securely"}
        </Button>
      </form>
      
      <div className="mt-6 text-center text-sm text-stone-500">
        Don&apos;t have an account?{" "}
        <a href="/doctor/register" className="text-navy-900 hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900">
          Register here
        </a>
      </div>
        </div>
      </div>
    </div>
  );
}
