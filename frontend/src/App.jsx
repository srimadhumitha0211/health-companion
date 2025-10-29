
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login'; import Register from './pages/Register';
import Dashboard from './pages/Dashboard'; import Readings from './pages/Readings'; import Profile from './pages/Profile'; import Tips from './pages/Tips';
import Navbar from './components/Navbar'; import { AuthContext } from './context/AuthContext';

function Private({ children }){ const { user } = React.useContext(AuthContext); return user ? children : <Navigate to="/login" />; }

export default function App(){
  return (<><Navbar/><div className="container"><Routes>
    <Route path="/login" element={<Login/>} /><Route path="/register" element={<Register/>} />
    <Route path="/" element={<Private><Dashboard/></Private>} /><Route path="/readings" element={<Private><Readings/></Private>} />
    <Route path="/profile" element={<Private><Profile/></Private>} /><Route path="/tips" element={<Private><Tips/></Private>} />
  </Routes></div></>);
}
