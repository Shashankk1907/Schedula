import { useState, useCallback, useEffect } from "react";
import type { User } from "../types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("schedula_mock_user");
    let parsedUser: User | null = null;
    if (stored) {
      try {
        parsedUser = JSON.parse(stored);
      } catch {
        localStorage.removeItem("schedula_mock_user");
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUser(parsedUser);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsInitializing(false);
  }, []);

  const login = useCallback((email: string) => {
    const mockUser: User = {
      id: "u_1",
      name: email.split("@")[0].replace(/[._]/g, " "),
      email,
    };
    localStorage.setItem("schedula_mock_user", JSON.stringify(mockUser));
    setUser(mockUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("schedula_mock_user");
    setUser(null);
  }, []);

  return { user, isInitializing, login, logout };
}
