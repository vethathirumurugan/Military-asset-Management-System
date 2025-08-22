import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function NetMovementModal({ onClose, filters }){
  const [details, setDetails] = useState({ purchases:0, transferIn:0, transferOut:0 });

  useEffect(()=>{ fetchDetails(); }, []);

  async function fetchDetails(){
    try{
      const res = await api.get('/dashboard', { params: filters }); // dashboard returns breakdown
      setDetails({ purchases: res.data.purchases, transferIn: res.data.transferIn, transferOut: res.data.transferOut });
    }catch(err){ console.error(err); }
  }

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Net Movement Details</h3>
        <div>Purchases: {details.purchases}</div>
        <div>Transfer In: {details.transferIn}</div>
        <div>Transfer Out: {details.transferOut}</div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
