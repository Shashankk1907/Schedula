"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDoctorAuth } from "@/features/auth/hooks/useDoctorAuth";
import { DoctorAppShell } from "@/components/layout/DoctorAppShell";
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

  return (
    <DoctorAppShell user={doctor} onLogout={handleLogout}>
      {children}
    </DoctorAppShell>
  );
}
