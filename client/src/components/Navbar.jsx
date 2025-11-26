import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header style={{ background: '#0f172a', color: '#fff' }}>
      <nav className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: '1.2rem' }}>
          MovieTix
        </Link>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <NavLink to="/" style={{ color: '#e2e8f0' }}>
            Home
          </NavLink>
          <NavLink to="/movies" style={{ color: '#e2e8f0' }}>
            Movies
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/profile" style={{ color: '#e2e8f0' }}>
              My Bookings
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" style={{ color: '#e2e8f0' }}>
              Admin
            </NavLink>
          )}
          {!isAuthenticated ? (
            <>
              <NavLink to="/login" style={{ color: '#e2e8f0' }}>
                Login
              </NavLink>
              <NavLink to="/register" style={{ color: '#e2e8f0' }}>
                Register
              </NavLink>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              style={{
                background: '#e11d48',
                border: 'none',
                color: '#fff',
                padding: '0.4rem 0.9rem',
                borderRadius: '999px',
                cursor: 'pointer',
              }}
            >
              {user?.name?.split(' ')[0]} • Logout
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

