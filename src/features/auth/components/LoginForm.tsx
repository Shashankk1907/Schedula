import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { BlurText } from "@/components/ui/BlurText";

interface LoginFormProps {
  onLogin: (email: string) => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }

    // Basic email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    // Simulate brief network delay for mock auth
    await new Promise((r) => setTimeout(r, 500));
    onLogin(trimmed);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row">
      {/* Editorial left panel */}
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-between border-r border-stone-200 min-h-[40vh] md:min-h-screen">
        <p className="text-2xl font-serif italic tracking-tight text-navy-900">Schedula.</p>
        <div>
          <h2 className="text-4xl md:text-4xl font-serif text-navy-900 leading-tight mb-6 max-w-lg">
            <BlurText text="Clinical intelligence." />
            <BlurText text="Designed for care." />
          </h2>
          <p className="text-base text-stone-500 max-w-md leading-relaxed">
            Connect with verified specialists, understand their credentials, and book with confidence.
          </p>
        </div>
        <p className="text-xs text-stone-400 tracking-wide uppercase">
          Trusted. Calm. Precise.
        </p>
      </div>

      {/* Sign-in right panel */}
      <div className="w-full md:w-1/2 p-8 md:p-24 flex flex-col justify-center bg-white">
        <div className="max-w-sm w-full">
          <h3 className="text-2xl font-serif text-navy-900 mb-2">Welcome back</h3>
          <p className="text-sm text-stone-500 mb-10">Sign in to access your appointments.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-stone-500 mb-2 uppercase tracking-widest"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="you@example.com"
                aria-describedby={error ? "email-error" : undefined}
                aria-invalid={!!error}
                className={`block w-full border-b bg-transparent py-3 text-navy-900 placeholder:text-stone-300 focus:outline-none transition-colors rounded-none text-base ${
                  error
                    ? "border-red-400 focus:border-red-600"
                    : "border-stone-300 focus:border-navy-900"
                }`}
              />
              {error && (
                <p id="email-error" role="alert" className="mt-2 text-sm text-red-600">
                  {error}
                </p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isLoading}
              className="w-full text-sm tracking-wide"
            >
              {isLoading ? "Signing in…" : "Continue to care"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
