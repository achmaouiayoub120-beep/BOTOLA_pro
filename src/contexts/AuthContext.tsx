import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '@/lib/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: string;
  createdAt?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: { email: string; password: string; firstName: string; lastName: string; phone?: string }) => Promise<User>;
  logout: () => void;
  updateProfile: (data: { firstName?: string; lastName?: string; phone?: string }) => Promise<User>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('botola_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('botola_token'));
  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = !!user && !!token;
  const isAdmin = user?.role === 'ADMIN';

  // Verify token on mount (mocked)
  useEffect(() => {
    if (token && !user) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  }, [token, user]);

  const login = useCallback(async (email: string, password: string) => {
    return new Promise<any>((resolve, reject) => {
      setTimeout(() => {
        // Mock authentication success
        const u = { 
          id: email === "admin@botola.ma" ? "1" : "2", 
          email, 
          firstName: email === "admin@botola.ma" ? "Admin" : "Ayoub", 
          lastName: "Achmaoui", 
          role: email === "admin@botola.ma" ? "ADMIN" : "USER" 
        };
        const t = "mock-token";
        setUser(u as any);
        setToken(t);
        localStorage.setItem('botola_token', t);
        localStorage.setItem('botola_user', JSON.stringify(u));
        resolve(u);
      }, 800);
    });
  }, []);

  const register = useCallback(async (data: { email: string; password: string; firstName: string; lastName: string; phone?: string }) => {
    return new Promise<any>((resolve) => {
      setTimeout(() => {
        const u = { id: "3", email: data.email, firstName: data.firstName, lastName: data.lastName, role: "USER" };
        const t = "mock-token";
        setUser(u as any);
        setToken(t);
        localStorage.setItem('botola_token', t);
        localStorage.setItem('botola_user', JSON.stringify(u));
        resolve(u);
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('botola_token');
    localStorage.removeItem('botola_user');
    window.location.href = '/login';
  }, []);

  const updateProfile = useCallback(async (data: { firstName?: string; lastName?: string; phone?: string }) => {
    return new Promise<any>((resolve) => {
      setTimeout(() => {
        const updated = { ...user, ...data } as any;
        setUser(updated);
        localStorage.setItem('botola_user', JSON.stringify(updated));
        resolve(updated);
      }, 500);
    });
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, isAdmin, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
