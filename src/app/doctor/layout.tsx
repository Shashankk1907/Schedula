"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { AppShell } from "@/components/layout/AppShell";
import Link from "next/link";
import { cn } from "@/lib/utils/styles";
import { Loader2 } from "lucide-react";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  const { doctor, isInitializing, logout } = useDoctorAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isInitializing && !doctor && !pathname.includes("/login") && !pathname.includes("/register")) {
      router.push("/doctor/login");
    }
  }, [doctor, isInitializing, pathname, router]);

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-navy-400" />
      </div>
    );
  }

  const isAuthPage = pathname.includes("/login") || pathname.includes("/register");
  
  if (isAuthPage) {
    return <>{children}</>;
  }

  if (!doctor) return null;

  const handleLogout = () => {
    logout();
    router.push("/doctor/login");
  };

  const navItems = [
    { name: "Dashboard", href: "/doctor/dashboard" },
    { name: "Appointments", href: "/doctor/appointments" },
    { name: "Profile & Availability", href: "/doctor/profile" },
  ];

  return (
    <AppShell user={doctor} onLogout={handleLogout}>
      <div className="mb-8 border-b border-stone-200">
        <nav className="-mb-px flex gap-8" aria-label="Tabs">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/doctor/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium",
                  isActive
                    ? "border-[#0891B2] text-[#0891B2]"
                    : "border-transparent text-stone-500 hover:border-stone-300 hover:text-stone-700"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      {children}
    </AppShell>
  );
}
