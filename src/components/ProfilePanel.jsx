import React, { useState } from 'react';
import '../styles/ProfilePanel.css';

const initialUser = {
  name: 'Sadiqali',
  id: 'USR001',
  type: 'Admin',
  phone: '+91 98765 43210',
  email: 'sadiqali@example.com',
  avatar: '/profile-icon.png',
};

const ProfilePanel = () => {
  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-panel">
      <h3>👤 Profile</h3>
      <div className="profile-card">
        <img src={user.avatar} alt="Profile" className="profile-avatar" />

        <div className="profile-info">
          {isEditing ? (
            <>
              <input name="name" value={user.name} onChange={handleChange} />
              <input name="id" value={user.id} onChange={handleChange} disabled />
              <input name="type" value={user.type} onChange={handleChange} />
              <input name="phone" value={user.phone} onChange={handleChange} />
              <input name="email" value={user.email} onChange={handleChange} />
            </>
          ) : (
            <>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>User ID:</strong> {user.id}</p>
              <p><strong>User Type:</strong> {user.type}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Email:</strong> {user.email}</p>
            </>
          )}

          <button onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Save Profile' : 'Edit Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;
