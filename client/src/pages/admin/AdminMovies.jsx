import { useEffect, useState } from 'react';
import api from '../../services/api';

const emptyForm = {
  title: '',
  description: '',
  genre: '',
  language: '',
  duration: '',
  releaseDate: '',
  posterUrl: '',
  trailerUrl: '',
  rating: '',
};

const placeholderPoster = 'https://via.placeholder.com/120x160?text=Poster';

const AdminMovies = () => {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [search, setSearch] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchMovies = async () => {
    try {
      const { data } = await api.get('/movies');
      setMovies(data);
    } catch (error) {
      console.error('Failed to fetch movies', error.message);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    setIsSubmitting(true);
    try {
      const payload = { ...form, duration: Number(form.duration), rating: Number(form.rating || 0) };
      if (editingId) {
        await api.put(`/admin/movies/${editingId}`, payload);
        setMessage({ type: 'success', text: 'Movie updated successfully' });
      } else {
        await api.post('/admin/movies', payload);
        setMessage({ type: 'success', text: 'Movie created successfully' });
      }
      setForm(emptyForm);
      setEditingId(null);
      fetchMovies();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Action failed' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setForm({
      title: movie.title,
      description: movie.description,
      genre: movie.genre,
      language: movie.language,
      duration: movie.duration,
      releaseDate: movie.releaseDate?.split('T')[0],
      posterUrl: movie.posterUrl || '',
      trailerUrl: movie.trailerUrl || '',
      rating: movie.rating || 0,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    try {
      await api.delete(`/admin/movies/${id}`);
      fetchMovies();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Delete failed' });
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const filteredMovies = movies.filter((movie) => {
    const q = search.toLowerCase();
    return (
      movie.title.toLowerCase().includes(q) ||
      movie.genre.toLowerCase().includes(q) ||
      movie.language.toLowerCase().includes(q)
    );
  });

  const sortedMovies = [...filteredMovies].sort(
    (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
  );

  return (
    <div className="container">
      <header style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="page-title" style={{ marginBottom: '0.25rem' }}>
            Movie Catalog
          </h2>
          <p style={{ margin: 0, color: '#475569' }}>Admins can add, edit, or archive movie titles here.</p>
        </div>
        <div className="card" style={{ minWidth: '220px' }}>
          <p style={{ margin: '0 0 0.25rem', color: '#94a3b8' }}>Total Movies</p>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700 }}>{movies.length}</p>
        </div>
      </header>

      <form className="card" style={{ display: 'grid', gap: '1.2rem', marginTop: '1.5rem' }} onSubmit={handleSubmit}>
        {message.text && (
          <p style={{ margin: 0, color: message.type === 'error' ? '#dc2626' : '#16a34a' }}>{message.text}</p>
        )}
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '2fr 1fr' }}>
          <div style={{ display: 'grid', gap: '0.8rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <input placeholder="Title" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required />
            <input placeholder="Genre" value={form.genre} onChange={(e) => setForm((p) => ({ ...p, genre: e.target.value }))} required />
            <input placeholder="Language" value={form.language} onChange={(e) => setForm((p) => ({ ...p, language: e.target.value }))} required />
            <input type="number" placeholder="Duration (mins)" value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} required />
            <input type="date" value={form.releaseDate} onChange={(e) => setForm((p) => ({ ...p, releaseDate: e.target.value }))} required />
            <input type="number" placeholder="Rating" step="0.1" value={form.rating} onChange={(e) => setForm((p) => ({ ...p, rating: e.target.value }))} />
            <input placeholder="Poster URL" value={form.posterUrl} onChange={(e) => setForm((p) => ({ ...p, posterUrl: e.target.value }))} />
            <input placeholder="Trailer URL" value={form.trailerUrl} onChange={(e) => setForm((p) => ({ ...p, trailerUrl: e.target.value }))} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <img
              src={form.posterUrl || placeholderPoster}
              alt="poster-preview"
              style={{ width: '100%', maxWidth: '180px', borderRadius: '12px', alignSelf: 'center' }}
              onError={(event) => {
                event.target.src = placeholderPoster;
              }}
            />
            <textarea
              placeholder="Description"
              rows={4}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              required
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              background: '#0f172a',
              color: '#fff',
              border: 'none',
              padding: '0.9rem 1.4rem',
              borderRadius: '8px',
              minWidth: '160px',
            }}
          >
            {editingId ? (isSubmitting ? 'Saving...' : 'Update Movie') : isSubmitting ? 'Creating...' : 'Create Movie'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              style={{
                border: '1px solid #cbd5f5',
                background: 'transparent',
                padding: '0.9rem 1.4rem',
                borderRadius: '8px',
              }}
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <section style={{ marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0 }}>All Movies</h3>
          <input
            type="search"
            placeholder="Search title, genre or language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: '320px' }}
          />
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th align="left">Title</th>
                <th align="left">Genre</th>
                <th align="left">Language</th>
                <th align="left">Release</th>
                <th align="left">Duration</th>
                <th align="left">Rating</th>
                <th align="left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedMovies.map((movie) => (
                <tr key={movie._id}>
                  <td style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={movie.posterUrl || placeholderPoster}
                      alt={movie.title}
                      style={{ width: '45px', height: '60px', borderRadius: '6px', objectFit: 'cover' }}
                      onError={(event) => {
                        event.target.src = placeholderPoster;
                      }}
                    />
                    <div>
                      <p style={{ margin: 0, fontWeight: 600 }}>{movie.title}</p>
                      <small style={{ color: '#94a3b8' }}>{movie.description?.slice(0, 45)}...</small>
                    </div>
                  </td>
                  <td>{movie.genre}</td>
                  <td>{movie.language}</td>
                  <td>{new Date(movie.releaseDate).toLocaleDateString()}</td>
                  <td>{movie.duration} mins</td>
                  <td>{Number(movie.rating || 0).toFixed(1)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button
                        type="button"
                        onClick={() => handleEdit(movie)}
                        style={{
                          border: '1px solid #cbd5f5',
                          background: 'transparent',
                          padding: '0.35rem 0.8rem',
                          borderRadius: '6px',
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(movie._id)}
                        style={{
                          border: 'none',
                          background: '#fee2e2',
                          color: '#b91c1c',
                          padding: '0.35rem 0.8rem',
                          borderRadius: '6px',
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {sortedMovies.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '1.5rem', color: '#94a3b8' }}>
                    No movies found for your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminMovies;

