import { useEffect, useState } from 'react';
import api from '../../services/api';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/admin/bookings');
        setBookings(data);
      } catch (error) {
        console.error('Failed to load admin bookings', error.message);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="container">
      <h2 className="page-title">All Bookings</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th align="left">User</th>
              <th align="left">Movie</th>
              <th align="left">Show Time</th>
              <th align="left">Seats</th>
              <th align="left">Amount</th>
              <th align="left">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>
                  {booking.user?.name}
                  <br />
                  <small>{booking.user?.email}</small>
                </td>
                <td>{booking.show?.movie?.title}</td>
                <td>
                  {booking.show && new Date(booking.show.showDate).toLocaleDateString()} {booking.show?.showTime}
                </td>
                <td>{booking.seats.join(', ')}</td>
                <td>₹{booking.totalAmount}</td>
                <td>{booking.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookings;

