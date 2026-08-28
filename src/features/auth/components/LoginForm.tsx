import { useState } from "react";
import { Button } from "@/components/ui/Button";

interface LoginFormProps {
  onLogin: (email: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onLogin(email.trim());
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center border-r border-stone-200">
        <h1 className="text-xl font-serif italic text-navy-900 mb-20">Schedula.</h1>
        <h2 className="text-4xl md:text-5xl font-serif text-navy-900 leading-tight mb-6 max-w-lg">
          Clinical intelligence.<br />Designed for care.
        </h2>
        <p className="text-lg text-stone-600 max-w-md leading-relaxed">
          Access our network of specialists and manage your consultations in a secure, transparent environment.
        </p>
      </div>

      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-white">
        <div className="max-w-sm w-full">
          <h3 className="text-2xl font-serif text-navy-900 mb-8">Sign in</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-navy-900 mb-2 uppercase tracking-wide text-xs">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@clinic.com"
                className="block w-full border-b border-stone-300 bg-transparent py-2.5 text-navy-900 placeholder:text-stone-400 focus:border-navy-900 focus:outline-none transition-colors rounded-none"
              />
            </div>
            <Button type="submit" size="lg" className="w-full mt-4">
              Continue to operations
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
