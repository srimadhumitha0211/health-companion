
import React, { useEffect, useState } from 'react'; import API from '../api';
export default function Tips(){ const [tips,setTips]=useState([]);
  useEffect(()=>{ async function load(){ try{ const res = await API.get('/tips'); setTips(res.data.tips); }catch(e){ console.error(e) } } load(); },[]);
  return (<div><h2 className="text-2xl font-semibold mb-3">Wellness Tips</h2><ul className="space-y-2">{tips.map((t,i)=><li key={i} className="p-3 bg-white border rounded">{t}</li>)}</ul></div>);
}
