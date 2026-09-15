import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import {
  setAccessToken as saveAccessToken,
  clearAccessToken,
} from "@/auth/token-store";

export type UserRole = "admin" | "staff" | "user";

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (accessToken: string, user: AuthUser) => void;
  clearAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);

  const setAuth = (token: string, authenticatedUser: AuthUser) => {
    saveAccessToken(token);

    setAccessTokenState(token);
    setUser(authenticatedUser);
  };

  const clearAuth = () => {
    clearAccessToken();

    setAccessTokenState(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!accessToken,
        setAuth,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}