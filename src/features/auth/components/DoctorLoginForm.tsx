import { useState } from "react";
import { useDoctorAuth } from "../hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function DoctorLoginForm() {
  const { login } = useDoctorAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    // In a real app, validate credentials via API
    login(email);
    // Redirect is handled by the page or a layout wrapper usually, 
    // or we can use window.location
    window.location.href = "/doctor/dashboard";
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white border border-stone-200 rounded-xl shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif text-navy-900 mb-2">Doctor Login</h2>
        <p className="text-stone-500">Sign in to manage your appointments and schedule.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {error && (
          <div role="alert" className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-navy-900">
            Email address
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dr.smith@clinic.com"
            autoComplete="email"
            required
            aria-required="true"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-medium text-navy-900">
            Password
          </label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            aria-required="true"
          />
        </div>

        <Button type="submit" className="w-full bg-[#0891B2] hover:bg-[#164E63] text-white">
          Sign in securely
        </Button>
      </form>
      
      <div className="mt-6 text-center text-sm text-stone-500">
        Don&apos;t have an account?{" "}
        <a href="/doctor/register" className="text-[#0891B2] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]">
          Register here
        </a>
      </div>
    </div>
  );
}
