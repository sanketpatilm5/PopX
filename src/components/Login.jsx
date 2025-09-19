import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const navigate = useNavigate();
  const submit = (e)=>{ e.preventDefault(); navigate('/profile'); }
  return (
    <div className="page-wrap">
      <div className="phone-frame">
        <div className="phone-inner form">
          <h2 className="title">Signin to your <br/>PopX account</h2>
          <p className="muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          <form onSubmit={submit} className="form-stack">
            <label className="field-label">Email Address</label>
            <input className="input" type="email" placeholder="Enter email address" required />
            <label className="field-label">Password</label>
            <input className="input" type="password" placeholder="Enter password" required />
            <button className="btn primary full">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
