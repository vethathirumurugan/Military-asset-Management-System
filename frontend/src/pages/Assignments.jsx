import React, { useEffect, useState } from 'react';
import api from '../services/api';
import './Assignments.css'; // Add this line for styling

export default function Assignments(){
  const [form, setForm] = useState({ assetId:'', baseId:'', assignedTo:'', quantity:0 });
  const [assets, setAssets] = useState([]);
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(()=>{ loadAssets(); loadHistory(); }, []);

  async function loadAssets(){ try{ const res = await api.get('/assets'); setAssets(res.data); }catch(err){ console.error(err); } }
  async function loadHistory(){ try{ const res = await api.get('/assignments'); setHistory(res.data); }catch(err){ console.error(err); } }

  async function submit(e){ e.preventDefault(); try{ await api.post('/assignments', form); setMsg('Assignment done'); loadHistory(); }catch(err){ setMsg(err.response?.data?.message || err.message); } }

  return (
    <div>
      <h2>Assignments</h2>
      <form onSubmit={submit} className="card">
        <label>Asset</label>
        <select value={form.assetId} onChange={e=>setForm({...form,assetId:e.target.value})}>
          <option value="">-- select asset --</option>
          {assets.map(a=> <option key={a._id} value={a._id}>{a.name} ({a.code})</option>)}
        </select>
        <input placeholder="Base ID" value={form.baseId} onChange={e=>setForm({...form,baseId:e.target.value})} />
        <input placeholder="Assigned To (personnel id/name)" value={form.assignedTo} onChange={e=>setForm({...form,assignedTo:e.target.value})} />
        <input type="number" placeholder="Quantity" value={form.quantity} onChange={e=>setForm({...form,quantity:parseInt(e.target.value||0)})} />
        <button>Assign</button>
      </form>
      <div className="msg">{msg}</div>

      <h3>Assignment History</h3>
      <table className="table">
        <thead><tr><th>Asset</th><th>Base</th><th>Assigned To</th><th>Qty</th><th>Status</th></tr></thead>
        <tbody>
          {history.map(h=>(
            <tr key={h._id}>
              <td>{h.asset?.name || h.asset}</td>
              <td>{h.base?.name || h.base}</td>
              <td>{h.assignedTo}</td>
              <td>{h.quantity}</td>
              <td>{h.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
