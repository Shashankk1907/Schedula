import { useState } from "react";
import { useDoctorAuth } from "../hooks/useDoctorAuth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function DoctorRegisterForm() {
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
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password || !formData.specialty) {
      setError("Please fill in all required fields.");
      return;
    }

    // Register user
    register({
      ...formData,
      name: formData.name.startsWith("Dr.") ? formData.name : `Dr. ${formData.name}`,
    });
    
    // Redirect to login
    window.location.href = "/doctor/login";
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 bg-white border border-stone-200 rounded-xl shadow-sm">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif text-navy-900 mb-2">Doctor Registration</h2>
        <p className="text-stone-500">Join our network to manage patients and appointments.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {error && (
          <div role="alert" className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-navy-900">
              Full Name *
            </label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Sarah Chen"
              required
              aria-required="true"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-navy-900">
              Email address *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="dr.chen@clinic.com"
              required
              aria-required="true"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-navy-900">
              Password *
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              aria-required="true"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="specialty" className="block text-sm font-medium text-navy-900">
              Specialty *
            </label>
            <Input
              id="specialty"
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              placeholder="e.g. Cardiology"
              required
              aria-required="true"
            />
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
            />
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
            />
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
          />
        </div>

        <div className="pt-4">
          <Button type="submit" className="w-full bg-[#0891B2] hover:bg-[#164E63] text-white">
            Register Account
          </Button>
        </div>
      </form>
      
      <div className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <a href="/doctor/login" className="text-[#0891B2] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]">
          Sign in here
        </a>
      </div>
    </div>
  );
}
