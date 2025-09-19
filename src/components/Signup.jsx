import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const navigate = useNavigate();
  const submit = (e)=>{ e.preventDefault(); navigate('/profile'); }
  return (
    <div className="page-wrap">
      <div className="phone-frame long">
        <div className="phone-inner form">
          <h2 className="title">Create your<br/>PopX account</h2>
          <form className="form-stack" onSubmit={submit}>
            <label className="field-label">Full Name*</label>
            <input className="input" placeholder="Marry Doe" required />
            <label className="field-label">Phone number*</label>
            <input className="input" placeholder="+91 99999 99999" required />
            <label className="field-label">Email address*</label>
            <input className="input" type="email" placeholder="you@domain.com" required />
            <label className="field-label">Password*</label>
            <input className="input" type="password" placeholder="Choose a password" required />
            <label className="field-label">Company name</label>
            <input className="input" placeholder="Company" />
            <div className="radio-row">
              <div className="radio-item"><input type="radio" name="agency" defaultChecked/> <span>Yes</span></div>
              <div className="radio-item"><input type="radio" name="agency"/> <span>No</span></div>
            </div>
            <button className="btn primary full">Create Account</button>
          </form>
        </div>
      </div>
    </div>
  );
}
