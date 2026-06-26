import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import './Register.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const result = await register(name, email, password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <main>
      <div className="register-container">
        <div className="register-formContainer">
          <h1 className="register-title">SIGN UP</h1>
          <p className="register-subtitle">Create your account</p>

          {error && <div className="register-error">{error}</div>}

            <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              placeholder="Full Name"
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="register-input"
            />

            <input
              type="email"
              placeholder="Email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="register-input"
            />

            <div className="passwordContainer">
  <input
    type={showPassword ? 'text' : 'password'}
    placeholder="Password"
     autoComplete="new-password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
    className="registerInput"
  />

  <span
    className="eyeIcon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

           <div className="passwordContainer">
  <input
    type={showConfirmPassword ? 'text' : 'password'}
    placeholder="Confirm Password"
     autoComplete="new-password"
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
    required
    className="registerInput"
  />

  <span
    className="eyeIcon"
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
  >
    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

            <button
              type="submit"
              disabled={loading}
              className="register-button"
            >
              {loading ? 'CREATING ACCOUNT...' : 'SIGN UP'}
            </button>
          </form>

          <p className="register-link">
            Already have an account? <Link to="/login">LOGIN</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;