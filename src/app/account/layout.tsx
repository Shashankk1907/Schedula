"use client";

import { useAuth } from "@/features/auth/hooks/useAuth";
import { AppShell } from "@/components/layout/AppShell";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const { user, isInitializing, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isInitializing && !user) {
      router.push("/");
    }
  }, [user, isInitializing, router]);

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center bg-stone-50">
        <Loader2 className="size-8 animate-spin text-navy-400" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <AppShell user={user} onLogout={logout}>
      {children}
    </AppShell>
  );
}
