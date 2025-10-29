
import React, { useEffect, useState } from 'react'; import API from '../api';
export default function Dashboard(){ const [r,setR]=useState([]);
  useEffect(()=>{ async function load(){ try{ const res = await API.get('/readings'); setR(res.data.slice(0,5)); }catch(e){} } load(); },[]);
  return (<div><h1 className="text-3xl font-bold">Dashboard</h1><p className="mt-2">Latest readings</p><div className="mt-4 space-y-2">{r.map(x=> <div key={x._id} className="p-3 bg-white border rounded"><strong>{x.type}</strong>: {String(x.value)} {x.unit} <div className="text-sm text-gray-500">{new Date(x.timestamp).toLocaleString()}</div></div>)}</div></div>);
}
