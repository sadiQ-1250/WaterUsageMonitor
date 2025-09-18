import React from 'react';
import '../styles/OperatorNavbar.css';
import { useNavigate } from 'react-router-dom';

const OperatorNavbar = ({ activeTab, onNavigate }) => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  return (
    <nav className="operator-navbar">
      <div className="nav-left">
        <span className="nav-logo">Operator Panel</span>
        <ul className="nav-links">
          <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => onNavigate('dashboard')}>Dashboard</li>
          <li className={activeTab === 'alerts' ? 'active' : ''} onClick={() => onNavigate('alerts')}>Alerts</li>
          <li className={activeTab === 'suggestions' ? 'active' : ''} onClick={() => onNavigate('suggestions')}>Suggestions</li>
          
        </ul>
      </div>
      <div className="nav-right">
        <img
          src="/profile-icon.png"
          alt="Profile"
          className="profile-icon"
          onClick={() => onNavigate('profile')}
        />
        <button className="signout-button" onClick={handleSignOut}>Sign Out</button>
      </div>
    </nav>
  );
};

export default OperatorNavbar;
