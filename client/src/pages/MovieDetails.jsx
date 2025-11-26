import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const { data } = await api.get(`/movies/${id}`);
        setMovie(data.movie);
        setShows(data.shows);
      } catch (error) {
        console.error('Failed to load movie', error.message);
      }
    };
    fetchMovie();
  }, [id]);

  const handleBook = (showId) => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/book/${showId}` } });
      return;
    }
    navigate(`/book/${showId}`);
  };

  if (!movie) {
    return (
      <div className="container">
        <p>Loading movie...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '300px 1fr' }}>
      <img
        src={movie.posterUrl || 'https://via.placeholder.com/300x450?text=Poster'}
        alt={movie.title}
        style={{ width: '100%', borderRadius: '12px' }}
      />
      <div>
        <h2 className="page-title">{movie.title}</h2>
        <p>{movie.description}</p>
        <p>
          {movie.genre} • {movie.language} • {movie.duration} mins
        </p>
        <p>Release: {new Date(movie.releaseDate).toLocaleDateString()}</p>
        {movie.trailerUrl && (
          <a href={movie.trailerUrl} target="_blank" rel="noreferrer" style={{ color: '#2563eb' }}>
            Watch Trailer
          </a>
        )}

        <section style={{ marginTop: '2rem' }}>
          <h3>Upcoming Shows</h3>
          {shows.length === 0 ? (
            <p>No upcoming shows.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {shows.map((show) => (
                <div
                  key={show._id}
                  className="card"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: 600 }}>
                      {show.theatreName} • Screen {show.screen}
                    </p>
                    <p style={{ margin: 0, color: '#475569' }}>
                      {new Date(show.showDate).toLocaleDateString()} • {show.showTime}
                    </p>
                    <p style={{ margin: 0, color: '#475569' }}>Price: ₹{show.ticketPrice}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBook(show._id)}
                    style={{ background: '#22c55e', border: 'none', padding: '0.6rem 1rem', borderRadius: '8px', color: '#fff' }}
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default MovieDetails;

