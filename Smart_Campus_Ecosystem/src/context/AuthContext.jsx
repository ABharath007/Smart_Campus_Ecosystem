import React, { createContext, useState, useEffect, useContext } from 'react';
import { setAuthContext } from '../api/axiosConfig';

export const AuthContext = createContext({});

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize auth state from localStorage synchronously on mount
    try {
      const storedToken = localStorage.getItem('authToken');
      const storedUser = localStorage.getItem('user');

      if (storedToken) setToken(storedToken);
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch (err) {
      // If parsing fails, clear potentially corrupted values
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  // Register this context with axios config
  useEffect(() => {
    setAuthContext({ token, user, logout });
  }, [token, user]);

  const login = ({ token: newToken, user: newUser }) => {
    try {
      localStorage.setItem('authToken', newToken);
      localStorage.setItem('user', JSON.stringify(newUser || {}));
    } catch (e) {
      // ignore storage errors
    }
    setToken(newToken);
    setUser(newUser || null);
  };

  const logout = () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    } catch (e) {}
    setToken(null);
    setUser(null);
    
    // Clear history and prevent back navigation
    window.history.pushState(null, '', window.location.href);
    window.onpopstate = function () {
      window.history.pushState(null, '', window.location.href);
    };
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
