import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Login.css'; // <-- Add this line

export default function Login({ onLogin }){
  const [form, setForm] = useState({ email:'', password:'' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', form);
      onLogin(res.data);
    }catch(err){
      setMsg(err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input 
          placeholder="Email" 
          value={form.email} 
          onChange={e=>setForm({...form,email:e.target.value})} 
        />
        <input 
          placeholder="Password" 
          type="password" 
          value={form.password} 
          onChange={e=>setForm({...form,password:e.target.value})} 
        />
        <button>Login</button>
      </form>
      <div className="msg">{msg}</div>

      {/* Register redirect */}
      <p style={{marginTop:'1rem'}}>
        New user?{" "}
        <span 
          style={{color:'blue',cursor:'pointer',textDecoration:'underline'}} 
          onClick={()=>navigate('/register')}
        >
          Register here
        </span>
      </p>
    </div>
  );
}
