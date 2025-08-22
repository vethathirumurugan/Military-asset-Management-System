import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Purchases.css'; // Add this line for styling

export default function Purchases(){
  const [form, setForm] = useState({ assetId:'', baseId:'', quantity:0, invoiceRef:'' });
  const [assets, setAssets] = useState([]);
  const [msg, setMsg] = useState('');
  const [history, setHistory] = useState([]);

  useEffect(()=>{ loadAssets(); loadHistory(); }, []);

  async function loadAssets(){
    try{ const res = await api.get('/assets'); setAssets(res.data); }catch(err){ console.error(err); }
  }
  async function loadHistory(){
    try{ const res = await api.get('/purchases'); setHistory(res.data); }catch(err){ console.error(err); }
  }

  async function submit(e){
    e.preventDefault();
    try{
      await api.post('/purchases', form);
      setMsg('Purchase recorded');
      loadHistory();
    }catch(err){ setMsg(err.response?.data?.message || err.message); }
  }

  return (
    <div>
      <h2>Purchases</h2>
      <form onSubmit={submit} className="card">
        <label>Asset</label>
        <select value={form.assetId} onChange={e=>setForm({...form,assetId:e.target.value})}>
          <option value="">-- select asset --</option>
          {assets.map(a=> <option key={a._id} value={a._id}>{a.name} ({a.code})</option>)}
        </select>
        <input placeholder="Base ID" value={form.baseId} onChange={e=>setForm({...form,baseId:e.target.value})} />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form,quantity:parseInt(e.target.value||0)})} />
        <input placeholder="Invoice ref (optional)" value={form.invoiceRef} onChange={e=>setForm({...form,invoiceRef:e.target.value})} />
        <button>Record Purchase</button>
      </form>
      <div className="msg">{msg}</div>

      <h3>Purchase History</h3>
      <table className="table">
        <thead><tr><th>Asset</th><th>Base</th><th>Qty</th><th>Date</th></tr></thead>
        <tbody>
          {history.map(h=>(
            <tr key={h._id}>
              <td>{h.asset?.name || h.asset}</td>
              <td>{h.base?.name || h.base}</td>
              <td>{h.quantity}</td>
              <td>{new Date(h.date).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
