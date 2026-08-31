import { ReactNode } from "react";
import { User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AppShellProps {
  children: ReactNode;
  user: { name: string } | null;
  onLogout: () => void;
}

export function AppShell({ children, user, onLogout }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center">
            <h1 className="text-xl font-serif italic font-medium tracking-tight text-navy-900">
              Schedula.
            </h1>
          </div>
          {user && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-medium text-stone-600">
                <div className="grid size-7 place-items-center rounded-full bg-stone-100 text-stone-700">
                  <User className="size-4" />
                </div>
                <span>{user.name}</span>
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
