import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '480px' }}>
      <h2 className="page-title">Create Account</h2>
      <form className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={handleSubmit}>
        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          required
        />
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={form.password}
          onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          minLength={6}
          required
        />
        <button type="submit" disabled={loading} style={{ background: '#2563eb', border: 'none', borderRadius: '8px', color: '#fff', padding: '0.75rem' }}>
          {loading ? 'Creating...' : 'Register'}
        </button>
        <p style={{ margin: 0 }}>
          Already registered?{' '}
          <Link to="/login" style={{ color: '#2563eb' }}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;

