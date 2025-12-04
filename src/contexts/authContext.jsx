import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    // FIXED: Run ONCE on mount, NO token dependency
    const savedToken = localStorage.getItem('token');

    if (savedToken) {
        setToken(savedToken);  // Set token immediately
        
        fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${savedToken}` }
        })
        .then(res => res.json())
        .then(data => {
            if (data.role === 'admin') {
            setUser(data);
            } else {
            setToken(null);
            localStorage.removeItem('token');
            }
        })
        .catch(() => {
            setToken(null);
            localStorage.removeItem('token');
        })
        .finally(() => setLoading(false));
    } else {
        setLoading(false);
    }
    }, []);

  const login = async (email, password) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok && data.user.role === 'admin') {
      setToken(data.token);
      localStorage.setItem('token', data.token);
      setUser(data.user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, token, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
