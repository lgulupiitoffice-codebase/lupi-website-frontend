import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { subscribeToAuthEvent } from "@/auth/auth-event";
import {
  setAccessToken as saveAccessToken,
  clearAccessToken,
} from "@/auth/token-store";
import { refreshAccessToken } from "@/axios/auth/refresh-api";
import { getMeApi } from "@/axios/auth/me-api";
import { logoutApi, logoutAllApi } from "@/axios/auth/logout-api";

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
  isInitializing: boolean;
  setAuth: (accessToken: string, user: AuthUser) => void;
  clearAuth: () => void;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const setAuth = (token: string, authenticatedUser: AuthUser) => {
    saveAccessToken(token);

    setAccessTokenState(token);
    setUser(authenticatedUser);
  };

  useEffect(() => {
    const unsubscribe = subscribeToAuthEvent(() => {
      clearAuth();
    });

    return unsubscribe;
  }, []);

  const clearAuth = () => {
    clearAccessToken();

    setAccessTokenState(null);
    setUser(null);
  };
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const newAccessToken = await refreshAccessToken();

        // Save token FIRST
        saveAccessToken(newAccessToken);
        setAccessTokenState(newAccessToken);

        // Then get current user
        const response = await getMeApi();

        setUser(response.data.user);
      } catch {
        clearAccessToken();
        setAccessTokenState(null);
        setUser(null);
      } finally {
        setIsInitializing(false);
      }
    };

    restoreSession();
  }, []);

  const logout = async (): Promise<void> => {
    try {
      await logoutApi();
    } finally {
      clearAuth();
    }
  };

  const logoutAll = async (): Promise<void> => {
    try {
      await logoutAllApi();
    } finally {
      clearAuth();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!accessToken,
        isInitializing,
        setAuth,
        clearAuth,
        logout,
        logoutAll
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
