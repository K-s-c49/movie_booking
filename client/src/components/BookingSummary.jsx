const BookingSummary = ({ movie, show, seats = [], totalAmount }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <h3 style={{ marginTop: 0 }}>Booking Summary</h3>
      <p style={{ margin: '0.25rem 0' }}>
        <strong>Movie:</strong> {movie?.title || show?.movie?.title}
      </p>
      <p style={{ margin: '0.25rem 0' }}>
        <strong>Theatre:</strong> {show.theatreName} • Screen {show.screen}
      </p>
      <p style={{ margin: '0.25rem 0' }}>
        <strong>Show Time:</strong> {new Date(show.showDate).toLocaleDateString()} • {show.showTime}
      </p>
      <p style={{ margin: '0.25rem 0' }}>
        <strong>Seats:</strong> {seats.join(', ') || '—'}
      </p>
      <p style={{ margin: '0.25rem 0' }}>
        <strong>Total:</strong> ₹{totalAmount?.toFixed(2)}
      </p>
    </div>
  );
};

export default BookingSummary;

