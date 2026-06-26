import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);


  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <main>
      <div className="loginContainer">
        <div className="loginFormContainer">
          <h1 className="loginTitle">LOGIN</h1>
          <p className="loginSubtitle">Welcome back!</p>

          {error && <div className="loginError">{error}</div>}

          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="email"
              placeholder="Email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="loginInput"
            />

           <div className="passwordContainer">
  <input
    type={showPassword ? 'text' : 'password'}
    placeholder="Password"
    autoComplete="new-password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    className="loginInput"
  />

  <span
    className="eyeIcon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

            <button
              type="submit"
              disabled={loading}
              className="loginButton"
            >
              {loading ? 'LOGGING IN...' : 'LOGIN'}
            </button>
          </form>

          <p className="loginLink">
            Don't have an account? <Link to="/register">SIGN UP</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;