
import React from 'react'; import { Link } from 'react-router-dom'; import { AuthContext } from '../context/AuthContext';
export default function Navbar(){ const { user, logout } = React.useContext(AuthContext);
  return (<header className="bg-white shadow-sm"><div className="container flex justify-between items-center py-3">
    <div><Link to="/" className="font-bold text-lg">Health Companion</Link></div>
    <nav>{user ? (<><Link to="/readings" className="mr-4">Readings</Link><Link to="/tips" className="mr-4">Tips</Link><Link to="/profile" className="mr-4">Profile</Link><button onClick={logout} className="px-3 py-1 border rounded">Logout</button></>) : (<><Link to="/login" className="mr-4">Login</Link><Link to="/register">Register</Link></>)}</nav>
  </div></header>); }
