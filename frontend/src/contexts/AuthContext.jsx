import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const verifySession = useCallback(async () => {
    const token = localStorage.getItem('shahgroup_token');
    if (!token) {
      setUser(null);
      return false;
    }
    try {
      const res = await api.get('/auth/me');
      if (res.data?.user) {
        localStorage.setItem('shahgroup_user', JSON.stringify(res.data.user));
        setUser(res.data.user);
        return true;
      }
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('shahgroup_token');
        localStorage.removeItem('shahgroup_user');
        setUser(null);
        return false;
      }
    }
    return false;
  }, []);

  // İlk açılışta kayıtlı oturumu sunucudan canlı doğrula (şifre değiştiyse anında çıkış yapar)
  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const token = localStorage.getItem('shahgroup_token');
        const savedUser = localStorage.getItem('shahgroup_user');
        if (token && savedUser && savedUser !== 'undefined') {
          if (active) setUser(JSON.parse(savedUser));
          await verifySession();
        }
      } catch {
        localStorage.removeItem('shahgroup_token');
        localStorage.removeItem('shahgroup_user');
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [verifySession]);

  // Admin paneli açıkken diğer cihazdan şifre değişirse pencereye dönüldüğünde veya 15 sn içinde anında çıkış yap
  useEffect(() => {
    if (!user) return;
    const checkIfAdmin = () => {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        verifySession();
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkIfAdmin();
    };
    window.addEventListener('focus', checkIfAdmin);
    document.addEventListener('visibilitychange', onVisibility);
    const interval = setInterval(checkIfAdmin, 15000);
    return () => {
      window.removeEventListener('focus', checkIfAdmin);
      document.removeEventListener('visibilitychange', onVisibility);
      clearInterval(interval);
    };
  }, [user, verifySession]);

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    localStorage.setItem('shahgroup_token', res.data.token);
    localStorage.setItem('shahgroup_user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('shahgroup_token');
    localStorage.removeItem('shahgroup_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
