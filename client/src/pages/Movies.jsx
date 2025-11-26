import { useEffect, useState } from 'react';
import api from '../services/api';
import MovieCard from '../components/MovieCard';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [filters, setFilters] = useState({ search: '', genre: '', language: '' });
  const [loading, setLoading] = useState(false);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      const { data } = await api.get('/movies', { params });
      setMovies(data);
    } catch (error) {
      console.error('Failed to fetch movies', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchMovies();
  };

  return (
    <div className="container">
      <h2 className="page-title">Browse Movies</h2>
      <form
        onSubmit={handleSubmit}
        className="card"
        style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '2rem' }}
      >
        <input
          type="text"
          placeholder="Search by title"
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
        />
        <input
          type="text"
          placeholder="Genre"
          value={filters.genre}
          onChange={(e) => setFilters((prev) => ({ ...prev, genre: e.target.value }))}
        />
        <input
          type="text"
          placeholder="Language"
          value={filters.language}
          onChange={(e) => setFilters((prev) => ({ ...prev, language: e.target.value }))}
        />
        <button type="submit" style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', height: '42px' }}>
          Filter
        </button>
      </form>

      {loading ? (
        <p>Loading movies...</p>
      ) : movies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Movies;

