"use client";

import { ReactNode } from "react";
import { User, LogOut, Calendar } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { NotificationDropdown } from "@/features/notifications/components/NotificationDropdown";
import Link from "next/link";

interface AppShellProps {
  children: ReactNode;
  user: { name: string; id?: string } | null;
  onLogout: () => void;
}

export function AppShell({ children, user, onLogout }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f8]">
      <header className="border-b border-stone-200 bg-white sticky top-0 z-30">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-xl font-serif italic font-medium tracking-tight text-navy-900">
              Schedula.
            </Link>
            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium">
              <Link href="/" className="text-navy-900 hover:text-navy-700 transition-colors">
                Find Doctor
              </Link>
              <Link href="/account/appointments" className="text-stone-600 hover:text-navy-900 transition-colors">
                My Appointments
              </Link>
            </nav>
          </div>
          {user && (
            <div className="flex items-center gap-4">
              <Link href="/account/appointments" className="sm:hidden text-stone-500 hover:text-navy-900 p-2" aria-label="My appointments">
                <Calendar className="size-5" />
              </Link>
              <NotificationDropdown userId={user.id} />
              <div className="flex items-center gap-2 text-sm font-medium text-stone-600">
                <div className="grid size-7 place-items-center rounded-full bg-stone-100 text-stone-700">
                  <User className="size-4" />
                </div>
                <span className="hidden md:inline">{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout} aria-label="Log out">
                <LogOut className="size-4" />
              </Button>
            </div>
          )}
        </div>
      </header>
      <main className="flex-1 py-8 px-4 sm:px-8 lg:px-12 mx-auto max-w-7xl w-full">
        {children}
      </main>
    </div>
  );
}
