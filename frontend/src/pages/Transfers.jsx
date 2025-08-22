import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Transfers.css'; // Add this line for styling

export default function Transfers(){
  const [form, setForm] = useState({ assetId:'', fromBase:'', toBase:'', quantity:0 });
  const [assets, setAssets] = useState([]);
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(()=>{ loadAssets(); loadHistory(); }, []);

  async function loadAssets(){ try{ const res = await api.get('/assets'); setAssets(res.data); }catch(err){ console.error(err); } }
  async function loadHistory(){ try{ const res = await api.get('/transfers'); setHistory(res.data); }catch(err){ console.error(err); } }

  async function submit(e){ e.preventDefault(); try{ await api.post('/transfers', form); setMsg('Transfer initiated'); loadHistory(); }catch(err){ setMsg(err.response?.data?.message || err.message); } }

  async function complete(id){ try{ await api.post(`/transfers/${id}/complete`); loadHistory(); }catch(err){ console.error(err); } }

  return (
    <div>
      <h2>Transfers</h2>
      <form onSubmit={submit} className="card">
        <label>Asset</label>
        <select value={form.assetId} onChange={e=>setForm({...form,assetId:e.target.value})}>
          <option value="">-- select asset --</option>
          {assets.map(a=> <option key={a._id} value={a._id}>{a.name} ({a.code})</option>)}
        </select>
        <input placeholder="From Base ID" value={form.fromBase} onChange={e=>setForm({...form,fromBase:e.target.value})} />
        <input placeholder="To Base ID" value={form.toBase} onChange={e=>setForm({...form,toBase:e.target.value})} />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form,quantity:parseInt(e.target.value||0)})} />
        <button>Initiate Transfer</button>
      </form>
      <div className="msg">{msg}</div>

      <h3>Transfers</h3>
      <table className="table">
        <thead><tr><th>Asset</th><th>From</th><th>To</th><th>Qty</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          {history.map(h=>(
            <tr key={h._id}>
              <td>{h.asset?.name || h.asset}</td>
              <td>{h.fromBase?.name || h.fromBase}</td>
              <td>{h.toBase?.name || h.toBase}</td>
              <td>{h.quantity}</td>
              <td>{h.status}</td>
              <td>{h.status !== 'completed' && <button onClick={()=>complete(h._id)}>Complete</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
