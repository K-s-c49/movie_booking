import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('movie_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('movie_token'));
  const [loading, setLoading] = useState(false);

  const saveAuth = (authToken, authUser) => {
    setToken(authToken);
    setUser(authUser);
    localStorage.setItem('movie_token', authToken);
    localStorage.setItem('movie_user', JSON.stringify(authUser));
  };

  const clearAuth = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('movie_token');
    localStorage.removeItem('movie_user');
  };

  const fetchProfile = async () => {
    if (!token) return;
    try {
      const { data } = await api.get('/users/profile');
      setUser(data);
      localStorage.setItem('movie_user', JSON.stringify(data));
    } catch (error) {
      console.error('Profile fetch failed', error.message);
    }
  };

  const login = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', credentials);
      saveAuth(data.token, data.user);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload) => {
    setLoading(true);
    try {
      await api.post('/auth/register', payload);
      // auto-login after registration
      return login({ email: payload.email, password: payload.password });
    } finally {
      setLoading(false);
    }
  };

  const logout = async (callApi = true) => {
    try {
      if (callApi) {
        await api.post('/auth/logout');
      }
    } catch (error) {
      // ignore
    } finally {
      clearAuth();
    }
  };

  useEffect(() => {
    if (token && !user) {
      fetchProfile();
    }
  }, [token]);

  useEffect(() => {
    const listener = () => logout(false);
    window.addEventListener('auth:logout', listener);
    return () => window.removeEventListener('auth:logout', listener);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

