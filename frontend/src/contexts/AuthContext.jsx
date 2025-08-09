import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = Cookies.get('authToken');
    if (token) {
      setIsAuthenticated(true);
          fetch('http://127.0.0.1:3000/api/v1/auth/getUserId', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Auth': token 
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        console.log(' Data received:', data.data);
        setUser(data.data);
      })
      .catch(error => {
        console.error(' Error:', error);
      });
  

    }
    setIsLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      setIsLoading(true);
      const response = await authAPI.login(credentials);
      
      if (response.data.status === 'success') {
        const { token, user } = response.data;
        
        // Store token in cookie (expires in 7 days)
        Cookies.set('authToken', token, { expires: 7, secure: true, sameSite: 'strict' });
        
        setUser(user);
        setIsAuthenticated(true);
        toast.success('Welcome back!');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (userData) => {
    try {
      setIsLoading(true);
      const response = await authAPI.signup(userData);
      
      if (response.data.status === 'success') {
        const { token, user } = response.data;
        
        Cookies.set('authToken', token, { expires: 7, secure: true, sameSite: 'strict' });
        
        setUser(user);
        setIsAuthenticated(true);
        toast.success('Account created successfully!');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    Cookies.remove('authToken');
    setUser(null);
    setIsAuthenticated(false);
    toast.success('Logged out successfully');
  };

  const forgotPassword = async (email) => {
    try {
      setIsLoading(true);
      const response = await authAPI.forgotPassword(email);
      
      if (response.data.status === 'success') {
        toast.success('Password reset link sent to your email!');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to send reset email';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (token, passwords) => {
    try {
      setIsLoading(true);
      const response = await authAPI.resetPassword(token, passwords);
      
      if (response.data.status === 'success') {
        const { token: newToken } = response.data;
        
        Cookies.set('authToken', newToken, { expires: 7, secure: true, sameSite: 'strict' });
        setIsAuthenticated(true);
        toast.success('Password reset successfully!');
        return { success: true };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Password reset failed';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    forgotPassword,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
