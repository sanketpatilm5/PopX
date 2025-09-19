import React from 'react';
import { Link } from 'react-router-dom';
import LogoDots from './parts/LogoDots';

export default function Landing(){
  return (
    <div className="page-wrap">
      <div className="phone-frame">
        <div className="phone-inner">
          <div className="logo-area"><LogoDots/></div>
          <h2 className="title">Welcome to PopX</h2>
          <p className="muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
          <div className="spacer" />
          <Link to="/signup"><button className="btn primary">Create Account</button></Link>
          <Link to="/login"><button className="btn secondary">Already Registered? Login</button></Link>
        </div>
      </div>
    </div>
  );
}
