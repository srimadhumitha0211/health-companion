
import React, { createContext, useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
export const AuthContext = createContext();
export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token){ try{ const d = jwtDecode(token); setUser({ id: d.id, token }); }catch(e){ localStorage.removeItem('token') } }
  },[]);
  const login = (token, userInfo)=>{ localStorage.setItem('token', token); setUser({...userInfo, token}); }
  const logout = ()=>{ localStorage.removeItem('token'); setUser(null); }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}
