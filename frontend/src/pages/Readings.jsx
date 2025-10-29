
import React, { useEffect, useState } from 'react'; import API from '../api';
export default function Readings(){ const [readings,setReadings]=useState([]); const [type,setType]=useState('heart-rate');
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){ try{ const res = await API.get('/readings'); setReadings(res.data); }catch(e){} }
  async function addSample(){ try{ await API.post('/readings',{ type, value: Math.floor(60+Math.random()*60), unit: 'bpm' }); fetch(); }catch(e){console.error(e)} }
  return (<div><h2 className="text-2xl font-semibold mb-3">Readings</h2><div className="mb-3 flex gap-2"><select value={type} onChange={e=>setType(e.target.value)} className="p-2 border rounded"><option value="heart-rate">Heart Rate</option><option value="spo2">SpO2</option><option value="steps">Steps</option></select><button onClick={addSample} className="px-3 py-1 bg-blue-600 text-white rounded">Add sample</button></div><ul className="space-y-2">{readings.map(r=> <li key={r._id} className="p-3 bg-white border rounded"><div className="flex justify-between"><div><strong>{r.type}</strong> — {String(r.value)} {r.unit}</div><div className="text-sm text-gray-500">{new Date(r.timestamp).toLocaleString()}</div></div></li>)}</ul></div>); }
