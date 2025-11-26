import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import SeatSelector from '../components/SeatSelector';
import BookingSummary from '../components/BookingSummary';

const BookingPage = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchShow = async () => {
      try {
        const { data } = await api.get(`/shows/${showId}/seats`);
        setShow(data);
      } catch (err) {
        setError('Unable to load show details');
      }
    };
    fetchShow();
  }, [showId]);

  const handleToggleSeat = (seat) => {
    setSelectedSeats((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]));
  };

  const totalAmount = useMemo(() => selectedSeats.length * (show?.ticketPrice || 0), [selectedSeats, show]);

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      setError('Please select at least one seat');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await api.post('/bookings', { showId, seats: selectedSeats });
      setSuccess(true);
      // later you can replace this with real payment redirect
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!show) {
    return (
      <div className="container">
        <p>{error || 'Loading show...'}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="page-title">Select Seats</h2>
      {success && (
        <div
          className="card"
          style={{
            borderLeft: '4px solid #22c55e',
            marginBottom: '1.25rem',
            background: '#ecfdf5',
          }}
        >
          <h3 style={{ marginTop: 0, color: '#166534' }}>Booking locked in! 🎬</h3>
          <p style={{ margin: '0 0 0.5rem', color: '#166534' }}>
            Your seats are reserved and confirmed. A secure payment gateway step will be added here later –
            for now, enjoy this as an instant confirmation.
          </p>
          <button
            type="button"
            onClick={() => navigate('/profile')}
            style={{
              marginTop: '0.5rem',
              background: '#0f172a',
              color: '#fff',
              border: 'none',
              padding: '0.65rem 1.2rem',
              borderRadius: '999px',
            }}
          >
            View my bookings
          </button>
        </div>
      )}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>{show.movie?.title || 'Selected Show'}</strong>
        </p>
        <p style={{ margin: 0 }}>{show.theatreName} • {new Date(show.showDate).toLocaleDateString()} {show.showTime}</p>
        <p style={{ margin: 0 }}>Ticket price: ₹{show.ticketPrice}</p>
      </div>

      {error && <p style={{ color: '#dc2626' }}>{error}</p>}

      <SeatSelector
        totalSeats={show.totalSeats}
        bookedSeats={show.bookedSeats}
        selectedSeats={selectedSeats}
        onToggle={handleToggleSeat}
      />

      <BookingSummary show={show} seats={selectedSeats} totalAmount={totalAmount} />

      <button
        type="button"
        onClick={handleBooking}
        disabled={submitting}
        style={{ marginTop: '1.5rem', background: '#2563eb', color: '#fff', border: 'none', padding: '0.85rem 1.4rem', borderRadius: '10px' }}
      >
        {submitting ? 'Confirming...' : `Confirm Booking • ₹${totalAmount}`}
      </button>
    </div>
  );
};

export default BookingPage;

