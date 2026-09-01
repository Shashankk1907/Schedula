"use client";

import { ReactNode, useState, useEffect } from "react";
import { User, LogOut, LayoutDashboard, Calendar as CalendarIcon, Settings, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { NotificationDropdown } from "@/features/notifications/components/NotificationDropdown";

interface DoctorAppShellProps {
  children: ReactNode;
  user: { name: string } | null;
  onLogout: () => void;
}

const navItems = [
  { name: "Dashboard", href: "/doctor/dashboard", icon: LayoutDashboard },
  { name: "Appointments", href: "/doctor/appointments", icon: CalendarIcon },
  { name: "Profile", href: "/doctor/profile", icon: Settings },
];

function SidebarContent({ pathname, user, onLogout }: { pathname: string; user: { name: string } | null; onLogout: () => void }) {
  return (
    <div className="flex h-full flex-col bg-navy-950 text-white">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-navy-900">
        <h1 className="text-xl font-serif italic font-medium tracking-tight">
          Schedula.
        </h1>
      </div>
      
      <div className="flex flex-1 flex-col overflow-y-auto pt-6 pb-4">
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/doctor/dashboard" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-navy-900 text-white"
                    : "text-navy-200 hover:bg-navy-900 hover:text-white"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={cn(
                    "size-5 shrink-0 transition-colors",
                    isActive ? "text-white" : "text-navy-300 group-hover:text-white"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {user && (
        <div className="border-t border-navy-900 p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="grid size-8 place-items-center rounded-full bg-navy-800 text-navy-100 shrink-0">
              <User className="size-4" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-medium text-white truncate">{user.name}</span>
              <span className="text-xs text-navy-300 truncate">Provider</span>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-navy-200 hover:text-white hover:bg-navy-900 transition-colors h-10 px-3" 
            onClick={onLogout}
          >
            <LogOut className="size-4 mr-3" />
            Log out
          </Button>
        </div>
      )}
    </div>
  );
}

export function DoctorAppShell({ children, user, onLogout }: DoctorAppShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <SidebarContent pathname={pathname} user={user} onLogout={onLogout} />
      </div>

      {/* Mobile Sidebar overlay */}
      {isMobileMenuOpen && (
        <div className="relative z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity" onClick={() => setIsMobileMenuOpen(false)} />
          
          <div className="fixed inset-0 flex">
            <div className="relative mr-16 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out">
              <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                <button
                  type="button"
                  className="-m-2.5 p-2.5 text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close sidebar</span>
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>
              <SidebarContent pathname={pathname} user={user} onLogout={onLogout} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content wrapper */}
      <div className="flex flex-1 flex-col lg:pl-64 h-screen overflow-hidden">
        {/* Desktop top nav */}
        <div className="hidden lg:flex sticky top-0 z-40 h-16 shrink-0 items-center gap-x-4 border-b border-stone-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 justify-end">
          <div className="flex items-center gap-4">
            <NotificationDropdown />
          </div>
        </div>

        {/* Mobile top nav */}
        <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-stone-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:hidden">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-stone-700 lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="size-6" aria-hidden="true" />
          </button>
          
          <div className="flex flex-1 justify-between items-center ml-2">
             <h1 className="text-xl font-serif italic font-medium tracking-tight text-navy-900">
               Schedula.
             </h1>
             <NotificationDropdown />
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
