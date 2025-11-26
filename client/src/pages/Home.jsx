import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        setMovies(data.slice(0, 6));
      } catch (error) {
        console.error('Failed to load movies', error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  return (
    <div className="container">
      <section className="card" style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: '0 0 1rem', fontSize: '2.5rem' }}>Book Your Next Movie Night</h1>
        <p style={{ marginBottom: '1.5rem', color: '#475569' }}>Discover movies, pick seats, and confirm bookings in a few clicks.</p>
        <Link
          to="/movies"
          style={{ background: '#2563eb', color: '#fff', padding: '0.9rem 1.5rem', borderRadius: '10px', fontWeight: 600 }}
        >
          Browse Movies
        </Link>
      </section>

      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 className="page-title">Now Showing</h2>
          <Link to="/movies" style={{ color: '#2563eb', fontWeight: 600 }}>
            View all
          </Link>
        </div>

        {loading ? (
          <p>Loading movies...</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

