import React, { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadUser, handleOAuthCallback, logout, clearError } from '../store/slices/authSlice';
import { authAPI } from '../api';

interface AuthContextType {
  user: any;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: () => void;
  logout: () => void;
  handleOAuthCallback: (code: string) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isLoading, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  const login = () => {
    authAPI.initiateGoogleAuth();
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleOAuthCallbackAsync = async (code: string) => {
    await dispatch(handleOAuthCallback(code));
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout: handleLogout,
    handleOAuthCallback: handleOAuthCallbackAsync,
    clearError: handleClearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


