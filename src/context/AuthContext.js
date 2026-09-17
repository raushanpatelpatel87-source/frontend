import React, { createContext, useState, useCallback } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem("user");
  });
  const [loading, setLoading] = useState(false);

  const login = useCallback((userData) => {
    const userToSave = userData.user || userData;
    setUser(userToSave);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userToSave));
    if (userData.token) {
      localStorage.setItem("token", userData.token);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }, []);

  const signup = useCallback((userData) => {
    const userToSave = userData.user || userData;
    setUser(userToSave);
    setIsAuthenticated(true);
    localStorage.setItem("user", JSON.stringify(userToSave));
    if (userData.token) {
      localStorage.setItem("token", userData.token);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        setLoading,
        login,
        logout,
        signup
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
