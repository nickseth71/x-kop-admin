import React, { createContext, useContext, useState, useEffect } from "react";
import { getCurrentUser } from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState("pending");
  const [user, setUser] = useState(null);

  const logout = () => {
    localStorage.removeItem("Authorized_data");
    setUser(null);
    setIsAuthenticated("login");
  };

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("Authorized_data");

        if (token) {
          const data = await getCurrentUser();
          const parseToken = JSON.parse(token);

          setUser({
            ...data.data.data.user,
            ...parseToken,
          });

          setIsAuthenticated("done");
        } else {
          setIsAuthenticated("login");
        }
      } catch (err) {
        console.error(err);
        setIsAuthenticated("login");
      }
    })();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        user,
        setUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);