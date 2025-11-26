import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to load stats', error.message);
      }
    };
    fetchStats();
  }, []);

  if (!stats) {
    return (
      <div className="container">
        <p>Loading stats...</p>
      </div>
    );
  }

  const cards = [
    { label: 'Users', value: stats.totalUsers },
    { label: 'Movies', value: stats.totalMovies },
    { label: 'Shows', value: stats.totalShows },
    { label: 'Bookings', value: stats.totalBookings },
  ];

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 className="page-title" style={{ margin: 0 }}>
          Admin Dashboard
        </h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link
            to="/admin/movies"
            style={{
              background: '#2563eb',
              color: '#fff',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              fontWeight: 600,
            }}
          >
            Manage Products
          </Link>
          <Link
            to="/admin/shows"
            style={{
              border: '1px solid #2563eb',
              color: '#2563eb',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              fontWeight: 600,
            }}
          >
            Manage Shows
          </Link>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        {cards.map((card) => (
          <div key={card.label} className="card" style={{ textAlign: 'center' }}>
            <p style={{ margin: 0, color: '#475569' }}>{card.label}</p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700 }}>{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;

