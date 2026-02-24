import { createContext, useContext, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useLocalStorage } from '../../shared/hooks/useLocalStorage';

type AuthContextValue = {
  user: { email: string } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useLocalStorage<{ email: string } | null>('donuts-user', null);

  const value = useMemo(() => {
    const login = (email: string, password: string) => {
      if (!email.trim() || !password.trim()) return;
      setUser({ email });
    };

    const logout = () => setUser(null);

    return {
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    } satisfies AuthContextValue;
  }, [setUser, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
