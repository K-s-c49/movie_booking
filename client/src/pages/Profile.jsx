import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/users/bookings');
        setBookings(data);
      } catch (error) {
        console.error('Failed to load bookings', error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container">
      <section className="card">
        <h2 style={{ marginTop: 0 }}>Welcome back, {user?.name}</h2>
        <p>Email: {user?.email}</p>
        <p>Role: {user?.role}</p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h3>My Bookings</h3>
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.map((booking) => (
              <div key={booking._id} className="card">
                <p style={{ margin: '0 0 0.25rem' }}>
                  <strong>{booking.show?.movie?.title}</strong>
                </p>
                <p style={{ margin: '0 0 0.25rem', color: '#475569' }}>
                  {booking.show?.theatreName} • {new Date(booking.show?.showDate).toLocaleDateString()} {booking.show?.showTime}
                </p>
                <p style={{ margin: '0 0 0.25rem' }}>Seats: {booking.seats.join(', ')}</p>
                <p style={{ margin: 0 }}>
                  Amount: ₹{booking.totalAmount} • Status:{' '}
                  <span style={{ color: booking.status === 'cancelled' ? '#dc2626' : '#16a34a' }}>{booking.status}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Profile;

