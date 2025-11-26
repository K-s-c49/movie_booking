import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(form);
      const redirectTo = location.state?.from || '/';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '480px' }}>
      <h2 className="page-title">Login</h2>
      <form className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          required
        />
        <button type="submit" disabled={loading} style={{ background: '#2563eb', border: 'none', borderRadius: '8px', color: '#fff', padding: '0.75rem' }}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
        <p style={{ margin: 0 }}>
          No account?{' '}
          <Link to="/register" style={{ color: '#2563eb' }}>
            Register
          </Link>
        </p>
      </form>
      <p>(e.g., admin@example.com / password123)</p>
    </div>
  );
};

export default Login;

