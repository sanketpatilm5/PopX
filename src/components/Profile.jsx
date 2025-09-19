import React from 'react';
import Avatar from './parts/Avatar';

export default function Profile(){
  return (
    <div className="page-wrap">
      <div className="phone-frame long">
        <div className="phone-inner profile">
          <h3 className="profile-heading">Account Settings</h3>
          <div className="profile-card">
            <Avatar />
            <div className="profile-meta">
              <h4>Marry Doe</h4>
              <div className="email">Marry@gmail.com</div>
            </div>
          </div>
          <p className="muted-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.</p>
        </div>
      </div>
    </div>
  );
}
