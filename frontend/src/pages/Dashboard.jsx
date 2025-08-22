import React, { useEffect, useState } from 'react';
import api from '../services/api';
import NetMovementModal from '../components/NetMovementModal';
import './Dashboard.css';

export default function Dashboard(){
  const [metrics, setMetrics] = useState(null);
  const [filters, setFilters] = useState({ base:'', from:'', to:'' });
  const [showNet, setShowNet] = useState(false);

  useEffect(()=>{ fetchMetrics(); }, []);

  async function fetchMetrics(){
    try{
      const res = await api.get('/dashboard', { params: filters });
      setMetrics(res.data);
    }catch(err){ console.error(err); }
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="filters">
        <input placeholder="Base ID (optional)" value={filters.base} onChange={e=>setFilters({...filters,base:e.target.value})} />
        <input type="date" value={filters.from} onChange={e=>setFilters({...filters,from:e.target.value})} />
        <input type="date" value={filters.to} onChange={e=>setFilters({...filters,to:e.target.value})} />
        <button onClick={fetchMetrics}>Apply</button>
      </div>

      {metrics ? (
        <div className="cards">
          <div className="card">Opening Balance: {metrics.opening}</div>
          <div className="card">Closing Balance: {metrics.closing}</div>
          <div className="card clickable" onClick={()=>setShowNet(true)}>Net Movement: {metrics.net}</div>
          <div className="card">Assigned: {metrics.assigned}</div>
          <div className="card">Purchases: {metrics.purchases}</div>
        </div>
      ) : <div>Loading...</div>}

      {showNet && <NetMovementModal onClose={()=>setShowNet(false)} filters={filters} />}
    </div>
  );
}
