import React from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from '../components/Dashboard';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <div className="nav-center">
          <h1 className="home-title">Industrial Water Usage Monitor</h1>
        </div>
        <div className="nav-right">
          <button onClick={() => navigate('/signup')} className="signup-button">
            Sign Up
          </button>
          <button onClick={() => navigate('/login')} className="login-button">
            Login
          </button>
        </div>
      </nav>

      <div className="home-content">
        <Dashboard />
      </div>
    </div>
  );
};

export default Home;
