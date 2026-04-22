/**
 * AuthContext — Manus OAuth 認証状態管理
 */
import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import {
  useAuth as useAuthHook,
} from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

// ── Types ──────────────────────────────────────────────────────────

interface AuthContextType {
  user: ReturnType<typeof useAuthHook>["user"];
  isLoading: boolean;
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
}

// ── Context ────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ── Provider ───────────────────────────────────────────────────────

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { user, loading } = useAuthHook();
  const logout = trpc.auth.logout.useMutation();

  const signOut = async () => {
    await logout.mutateAsync();
    // Redirect to login
    window.location.href = "/";
  };

  const value: AuthContextType = {
    user,
    isLoading: loading,
    isAuthenticated: !!user,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ── Hook ───────────────────────────────────────────────────────────

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
