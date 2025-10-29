
import React, { useEffect, useState } from 'react'; import API from '../api';
export default function Profile(){ const [form,setForm]=useState({}); useEffect(()=>{ async function load(){ try{ const res = await API.get('/profile'); setForm(res.data || {}); }catch(e){} } load(); },[]);
  async function save(e){ e.preventDefault(); try{ await API.post('/profile', form); alert('Saved'); }catch(e){console.error(e)} }
  return (<div className="max-w-lg"><h2 className="text-2xl font-semibold mb-4">Health Profile</h2><form onSubmit={save} className="space-y-3">
    <input className="w-full p-2 border rounded" placeholder="Height (cm)" value={form.heightCm||''} onChange={e=>setForm({...form, heightCm: e.target.value})} />
    <input className="w-full p-2 border rounded" placeholder="Weight (kg)" value={form.weightKg||''} onChange={e=>setForm({...form, weightKg: e.target.value})} />
    <input className="w-full p-2 border rounded" placeholder="Blood type" value={form.bloodType||''} onChange={e=>setForm({...form, bloodType: e.target.value})} />
    <button className="px-4 py-2 bg-green-600 text-white rounded">Save Profile</button></form></div>);
}
