const getSeatLabel = (index) => `S${String(index + 1).padStart(2, '0')}`;

const SeatSelector = ({ totalSeats, bookedSeats = [], selectedSeats = [], onToggle }) => {
  const seats = Array.from({ length: totalSeats }, (_, i) => getSeatLabel(i));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))', gap: '0.5rem' }}>
      {seats.map((seat) => {
        const isBooked = bookedSeats.includes(seat);
        const isSelected = selectedSeats.includes(seat);
        return (
          <button
            type="button"
            key={seat}
            onClick={() => !isBooked && onToggle(seat)}
            disabled={isBooked}
            style={{
              padding: '0.75rem 0.5rem',
              borderRadius: '8px',
              border: 'none',
              cursor: isBooked ? 'not-allowed' : 'pointer',
              background: isBooked ? '#94a3b8' : isSelected ? '#22c55e' : '#e2e8f0',
              color: isBooked ? '#475569' : '#0f172a',
              fontWeight: 600,
            }}
          >
            {seat}
          </button>
        );
      })}
    </div>
  );
};

export default SeatSelector;

