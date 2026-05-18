import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as authApi from '../api/auth';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      setLoading(false);
      return;
    }

    setToken(storedToken);
    authApi.getMe()
      .then((response) => {
        setUser(response.data);
        localStorage.setItem('user', JSON.stringify(response.data));
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authApi.login(email, password);
      const { token: newToken } = response.data;

      localStorage.setItem('token', newToken);
      setToken(newToken);

      console.log('token before getMe:', localStorage.getItem('token'));
      
      const meResponse = await authApi.getMe();
      setUser(meResponse.data);
      localStorage.setItem('user', JSON.stringify(meResponse.data));

      toast.success('Вхід виконано успішно');
      return true;
    } catch (error) {
      console.error('Login error:', error);
      toast.error(error.response?.data?.message || 'Помилка входу');
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const response = await authApi.register(userData);
      const { token: newToken } = response.data;

      localStorage.setItem('token', newToken);
      setToken(newToken);

      const meResponse = await authApi.getMe();
      setUser(meResponse.data);
      localStorage.setItem('user', JSON.stringify(meResponse.data));

      toast.success('Реєстрація успішна');
      return true;
    } catch (error) {
      console.error('Register error:', error);
      toast.error(error.response?.data?.message || 'Помилка реєстрації');
      return false;
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);
      toast.success('Вихід виконано');
      navigate('/');
    }
  };

  const isAuthenticated = !!token && !!user;
  const isAdmin = user?.role === 'ADMIN';

  const value = {
    token,
    user,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
