
import React, { useState, useContext } from 'react'; import API from '../api'; import { AuthContext } from '../context/AuthContext'; import { useNavigate } from 'react-router-dom';
export default function Register(){ const { login } = useContext(AuthContext); const nav = useNavigate(); const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function handle(e){ e.preventDefault(); try{ const res = await API.post('/auth/register',{ name, email, password }); login(res.data.token, res.data.user); nav('/'); }catch(err){ alert(err.response?.data?.msg || err.message); } }
  return (<div className="max-w-md"><h2 className="text-2xl font-semibold mb-4">Register</h2><form onSubmit={handle} className="space-y-3">
    <input className="w-full p-2 border rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
    <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
    <button className="px-4 py-2 bg-green-600 text-white rounded">Create account</button></form></div>);
}
