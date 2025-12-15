import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User, UserRole, AuthResponse } from '@/types';
import { config } from '@/config/env';
import api from '@/lib/axios';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  hasRole: (roles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = () => {
      try {
        const storedUser = localStorage.getItem(config.userKey);
        const storedToken = localStorage.getItem(config.tokenKey);
        
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        localStorage.removeItem(config.userKey);
        localStorage.removeItem(config.tokenKey);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      // In a real app, this would be an API call
      // const response = await api.post<AuthResponse>('/auth/login', { email, password });
      // const { user, token } = response.data;
      
      // Mock login for demo purposes
      const mockUser: User = getMockUser(email);
      const mockToken = 'mock_jwt_token_' + Date.now();
      
      localStorage.setItem(config.tokenKey, mockToken);
      localStorage.setItem(config.userKey, JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      throw new Error('Invalid email or password');
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string, role: UserRole) => {
    try {
      // In a real app, this would be an API call
      // const response = await api.post<AuthResponse>('/auth/register', { name, email, password, role });
      // const { user, token } = response.data;
      
      // Mock registration for demo
      const mockUser: User = {
        id: 'user_' + Date.now(),
        email,
        name,
        role,
      };
      const mockToken = 'mock_jwt_token_' + Date.now();
      
      localStorage.setItem(config.tokenKey, mockToken);
      localStorage.setItem(config.userKey, JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      throw new Error('Registration failed. Please try again.');
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(config.tokenKey);
    localStorage.removeItem(config.userKey);
    setUser(null);
  }, []);

  const hasRole = useCallback((roles: UserRole[]) => {
    return user !== null && roles.includes(user.role);
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock user generator for demo
function getMockUser(email: string): User {
  const roleMap: Record<string, UserRole> = {
    'admin@hospital.com': 'ADMIN',
    'doctor@hospital.com': 'DOCTOR',
    'receptionist@hospital.com': 'RECEPTIONIST',
    'patient@hospital.com': 'PATIENT',
  };
  
  const role = roleMap[email] || 'PATIENT';
  const names: Record<UserRole, string> = {
    ADMIN: 'Admin User',
    DOCTOR: 'Dr. John Smith',
    RECEPTIONIST: 'Sarah Johnson',
    PATIENT: 'Michael Brown',
  };

  return {
    id: 'user_' + Date.now(),
    email,
    name: names[role],
    role,
  };
}
