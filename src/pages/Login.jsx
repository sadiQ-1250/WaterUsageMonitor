import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    loginType: '', // 👈 no default
  });

  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password, loginType } = formData;

    if (!username || !password || !loginType) {
      setError('All fields are required');
    } else {
      console.log('Selected login type:', loginType); // 👈 debug log
      alert(`Login successful as ${loginType}`);
      setError('');
      localStorage.setItem('userRole', loginType);
      navigate(loginType === 'Admin' ? '/admin' : '/operator');
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div>
          <label>Username</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <div>
          <label>Login Type</label>
          <select
            value={formData.loginType}
            onChange={(e) => setFormData({ ...formData, loginType: e.target.value })}
            required
          >
            <option value="" disabled>Select role</option>
            <option value="Admin">Admin</option>
            <option value="Operator">Operator</option>
          </select>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="button-group">
          <button type="submit">Login</button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="home-button"
          >
            ← Home
          </button>
        </div>
      </form>

      <p className="signup-link">
        No account?{' '}
        <span onClick={() => navigate('/signup')} className="click-here">
          Click here
        </span>
      </p>
    </div>
  );
};

export default Login;
