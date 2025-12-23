import { createContext, type ReactNode, useContext, useState } from "react";
import type { User } from "@/lib/permissions";

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Mock user - in real app, this would come from authentication
  const [user, setUser] = useState<User | null>({
    id: "1",
    name: "Dr. Smith",
    email: "smith@hospital.com",
    role: "doctor",
  });

  const login = (user: User) => {
    setUser(user);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
