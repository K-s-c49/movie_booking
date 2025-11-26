import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <img
        src={movie.posterUrl || 'https://via.placeholder.com/300x450?text=Poster'}
        alt={movie.title}
        style={{ width: '100%', borderRadius: '10px', height: '320px', objectFit: 'cover' }}
      />
      <div>
        <h3 style={{ margin: '0 0 0.25rem' }}>{movie.title}</h3>
        <p style={{ margin: '0 0 0.5rem', color: '#475569' }}>
          {movie.genre} • {movie.language}
        </p>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569' }}>Rating: {movie.rating?.toFixed?.(1) ?? movie.rating}</p>
      </div>
      <Link
        to={`/movies/${movie._id}`}
        style={{ marginTop: 'auto', textAlign: 'center', background: '#2563eb', color: '#fff', padding: '0.6rem', borderRadius: '8px' }}
      >
        View Details
      </Link>
    </div>
  );
};

export default MovieCard;

