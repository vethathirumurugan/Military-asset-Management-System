import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';   // ⬅️ Import Register
import Dashboard from './pages/Dashboard';
import Purchases from './pages/Purchases';
import Transfers from './pages/Transfers';
import Assignments from './pages/Assignments';
import api from './services/api';

function App(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const navigate = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token && !user){
      // Keep token; user will be read after login or reload
    }
  }, []);

  function handleLogin(data){
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    navigate('/');
  }

  function handleLogout(){
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  }

  return (
    <div className="app">
      <header className="header">
        <h1>MIL Asset Mgmt</h1>
        <nav>
          {user ? (
            <>
              <Link to="/">Dashboard</Link>
              <Link to="/purchases">Purchases</Link>
              <Link to="/transfers">Transfers</Link>
              <Link to="/assignments">Assignments</Link>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link> {/* ⬅️ Register link */}
            </>
          )}
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register />} /> {/* ⬅️ Register route */}
          <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/purchases" element={user ? <Purchases /> : <Navigate to="/login" />} />
          <Route path="/transfers" element={user ? <Transfers /> : <Navigate to="/login" />} />
          <Route path="/assignments" element={user ? <Assignments /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
