import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authApi, RegisterData, LoginData, AuthResponse } from '../api/authApi';

interface User {
  id: string;
  email: string;
}

interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (
    email: string,
    password: string,
    fullName: string,
    role: 'user' | 'admin'
  ) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionStr = localStorage.getItem('session');
    if (sessionStr) {
      try {
        const session = JSON.parse(sessionStr);
        setUser(session.user);
        setProfile(session.profile);
      } catch {
        localStorage.removeItem('session');
      }
    }
    setLoading(false);
  }, []);

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    role: 'user' | 'admin'
  ) => {
    try {
      const registerData: RegisterData = {
        name: fullName,
        email,
        password,
        role: role.toUpperCase() as 'USER' | 'ADMIN'
      };

      const response = await authApi.register(registerData);
      const data = response.data;

      const loggedUser: User = {
        id: data.email,
        email: data.email
      };

      const loggedProfile: Profile = {
        id: data.email,
        email: data.email,
        full_name: data.name,
        role: data.role.toLowerCase() as 'user' | 'admin'
      };

      const session = {
        user: loggedUser,
        profile: loggedProfile,
        token: data.token
      };

      localStorage.setItem('session', JSON.stringify(session));
      setUser(loggedUser);
      setProfile(loggedProfile);

      return { error: null };
    } catch (error: any) {
      return { 
        error: new Error(error.response?.data?.message || 'Registration failed') 
      };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const loginData: LoginData = { email, password };
      const response = await authApi.login(loginData);
      const data = response.data;

      const loggedUser: User = {
        id: data.email,
        email: data.email
      };

      const loggedProfile: Profile = {
        id: data.email,
        email: data.email,
        full_name: data.name,
        role: data.role.toLowerCase() as 'user' | 'admin'
      };

      const session = {
        user: loggedUser,
        profile: loggedProfile,
        token: data.token
      };

      localStorage.setItem('session', JSON.stringify(session));
      setUser(loggedUser);
      setProfile(loggedProfile);

      return { error: null };
    } catch (error: any) {
      return { 
        error: new Error(error.response?.data?.message || 'Login failed') 
      };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('session');
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}