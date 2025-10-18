import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (!storedUser) {
      alert('No account found. Please sign up first.');
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      navigate('/account');
    } else {
      alert('Invalid email or password!');
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-sm p-4 w-100" style={{ maxWidth: '400px' }}>
        <h4 className="text-center mb-2">
          Sign in to your <strong>PopX</strong> account
        </h4>
        <p className="text-muted text-center mb-4">
          Welcome back! Please login to continue.
        </p>

        <div className="mb-3">
          <label className="form-label text-primary">Email Address</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-primary">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="d-grid mb-3">
          <button className="btn btn-secondary" onClick={handleLogin}>
            Login
          </button>
        </div>

        <button
          className="btn btn-light text-primary w-100"
          onClick={() => navigate('/signup')}
        >
          Don’t have an account? Create Account
        </button>
      </div>
    </div>
  );
};

export default Login;
