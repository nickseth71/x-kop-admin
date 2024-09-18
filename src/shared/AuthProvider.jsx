import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUser } from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState("pending");
  const [user,setUser] = useState(null);


  const logout = () => {
    localStorage.removeItem('Authorized_data');
    setIsAuthenticated("login");
  };

  useEffect(()=>{
    ;(async ()=>{
      const token = localStorage.getItem('Authorized_data');
      if(token){
        const data = await getCurrentUser(token);
        console.log("My data",data.data.data.user)
        const parse_token = JSON.parse(token);
        setUser({...data.data.data.user,...parse_token});
        setIsAuthenticated("done");
      } else{
        setIsAuthenticated("login");
      }
    })();
  },[]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
