import { useEffect, useState } from 'react';
import api from '../../services/api';

const emptyShow = {
  movie: '',
  theatreName: '',
  screen: '',
  showDate: '',
  showTime: '',
  ticketPrice: '',
  totalSeats: '',
};

const AdminShows = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState('');
  const [shows, setShows] = useState([]);
  const [form, setForm] = useState(emptyShow);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        setMovies(data);
        if (data.length > 0) {
          setSelectedMovie(data[0]._id);
          setForm((prev) => ({ ...prev, movie: data[0]._id }));
        }
      } catch (error) {
        console.error('Failed to load movies', error.message);
      }
    };
    fetchMovies();
  }, []);

  const fetchShows = async (movieId) => {
    if (!movieId) return;
    try {
      const { data } = await api.get(`/shows/movie/${movieId}`);
      setShows(data);
    } catch (error) {
      console.error('Failed to load shows', error.message);
    }
  };

  useEffect(() => {
    fetchShows(selectedMovie);
  }, [selectedMovie]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const payload = {
        ...form,
        movie: form.movie || selectedMovie,
        ticketPrice: Number(form.ticketPrice),
        totalSeats: Number(form.totalSeats),
      };
      if (editingId) {
        await api.put(`/admin/shows/${editingId}`, payload);
        setMessage('Show updated');
      } else {
        await api.post('/admin/shows', payload);
        setMessage('Show created');
      }
      setForm((prev) => ({ ...emptyShow, movie: payload.movie }));
      setEditingId(null);
      fetchShows(payload.movie);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Action failed');
    }
  };

  const handleEdit = (show) => {
    setEditingId(show._id);
    setForm({
      movie: show.movie?._id || selectedMovie,
      theatreName: show.theatreName,
      screen: show.screen,
      showDate: show.showDate?.split('T')[0],
      showTime: show.showTime,
      ticketPrice: show.ticketPrice,
      totalSeats: show.totalSeats,
    });
    setSelectedMovie(show.movie?._id || selectedMovie);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this show?')) return;
    try {
      await api.delete(`/admin/shows/${id}`);
      fetchShows(selectedMovie);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Manage Shows</h2>

      <form className="card" style={{ display: 'grid', gap: '0.9rem' }} onSubmit={handleSubmit}>
        {message && <p>{message}</p>}
        <select value={form.movie || selectedMovie} onChange={(e) => { setForm((prev) => ({ ...prev, movie: e.target.value })); setSelectedMovie(e.target.value); }}>
          {movies.map((movie) => (
            <option key={movie._id} value={movie._id}>
              {movie.title}
            </option>
          ))}
        </select>
        <div style={{ display: 'grid', gap: '0.8rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <input placeholder="Theatre name" value={form.theatreName} onChange={(e) => setForm((p) => ({ ...p, theatreName: e.target.value }))} required />
          <input placeholder="Screen" value={form.screen} onChange={(e) => setForm((p) => ({ ...p, screen: e.target.value }))} required />
          <input type="date" value={form.showDate} onChange={(e) => setForm((p) => ({ ...p, showDate: e.target.value }))} required />
          <input type="time" value={form.showTime} onChange={(e) => setForm((p) => ({ ...p, showTime: e.target.value }))} required />
          <input type="number" placeholder="Ticket price" value={form.ticketPrice} onChange={(e) => setForm((p) => ({ ...p, ticketPrice: e.target.value }))} required />
          <input type="number" placeholder="Total seats" value={form.totalSeats} onChange={(e) => setForm((p) => ({ ...p, totalSeats: e.target.value }))} required />
        </div>
        <button type="submit" style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '0.9rem', borderRadius: '8px' }}>
          {editingId ? 'Update Show' : 'Create Show'}
        </button>
      </form>

      <section style={{ marginTop: '2rem' }}>
        <h3>Shows for selected movie</h3>
        {shows.length === 0 ? (
          <p>No shows yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th align="left">Theatre</th>
                  <th align="left">Date</th>
                  <th align="left">Time</th>
                  <th align="left">Price</th>
                  <th align="left">Seats</th>
                  <th align="left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shows.map((show) => (
                  <tr key={show._id}>
                    <td>{show.theatreName}</td>
                    <td>{new Date(show.showDate).toLocaleDateString()}</td>
                    <td>{show.showTime}</td>
                    <td>₹{show.ticketPrice}</td>
                    <td>
                      {show.bookedSeats.length}/{show.totalSeats}
                    </td>
                    <td>
                      <button type="button" onClick={() => handleEdit(show)} style={{ marginRight: '0.5rem' }}>
                        Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(show._id)} style={{ color: '#dc2626' }}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminShows;

