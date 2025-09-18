import React from 'react';
import '../styles/Navbar.css';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ activeSection, onNavigate }) => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  return (
    <nav className="admin-navbar">
      <div className="nav-left">
        <span className="nav-logo">Admin Panel</span>
        <ul className="nav-links">
          <li className={activeSection === 'dashboard' ? 'active' : ''} onClick={() => onNavigate('dashboard')}>Dashboard</li>
          <li className={activeSection === 'manage' ? 'active' : ''} onClick={() => onNavigate('manage')}>Manage</li>
          <li className={activeSection === 'alerts' ? 'active' : ''} onClick={() => onNavigate('alerts')}>Alerts</li>
          <li className={activeSection === 'queries' ? 'active' : ''} onClick={() => onNavigate('queries')}>Queries</li>
          <li className={activeSection === 'widget' ? 'active' : ''} onClick={() => onNavigate('Widget')}>Widget</li>
          
        </ul>
      </div>

      <div className="nav-right">
        <img
          src="/profile-icon.png"
          alt="Profile"
          className="profile-icon"
          onClick={() => onNavigate('profile')}
        />
        <button className="signout-button" onClick={handleSignOut}>
          Sign Out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
