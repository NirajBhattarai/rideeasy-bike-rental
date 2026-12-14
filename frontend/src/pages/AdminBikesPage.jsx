import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { formatMoney } from '../format.js';

const EMPTY = { name: '', description: '', categoryId: '', hourlyRate: '', dailyRate: '' };

// US-07, US-09, US-11: add bikes, toggle maintenance, retire bikes.
export default function AdminBikesPage() {
  const [bikes, setBikes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  const load = () => api('/bikes').then((d) => setBikes(d.bikes)).catch((err) => setError(err.message));
  useEffect(() => {
    load();
    api('/categories').then((d) => setCategories(d.categories)).catch((err) => setError(err.message));
  }, []);

  async function run(action) {
    setError('');
    try {
      await action();
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  const addBike = (e) => {
    e.preventDefault();
    run(async () => {
      await api('/bikes', {
        method: 'POST',
        body: { ...form, categoryId: Number(form.categoryId), hourlyRate: Number(form.hourlyRate), dailyRate: Number(form.dailyRate) },
      });
      setForm(EMPTY);
    });
  };

  const setStatus = (bike, status) => run(() => api(`/bikes/${bike.id}`, { method: 'PATCH', body: { status } }));
  const retire = (bike) => run(() => api(`/bikes/${bike.id}`, { method: 'DELETE' }));
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <>
      <section>
        <h2>Add a bike</h2>
        <form onSubmit={addBike}>
          <label>Name<input value={form.name} onChange={update('name')} required /></label>
          <label>Category
            <select value={form.categoryId} onChange={update('categoryId')} required>
              <option value="">Choose…</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>Per hour<input type="number" min="0.5" step="0.5" value={form.hourlyRate} onChange={update('hourlyRate')} required /></label>
          <label>Per day<input type="number" min="1" step="1" value={form.dailyRate} onChange={update('dailyRate')} required /></label>
          <label>Description<input value={form.description} onChange={update('description')} /></label>
          <button type="submit">Add bike</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>
      <section>
        <h2>Fleet</h2>
        <table>
          <thead><tr><th>Bike</th><th>Category</th><th>Per hour</th><th>Per day</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {bikes.map((bike) => (
              <tr key={bike.id}>
                <td>{bike.name}</td>
                <td>{bike.category.name}</td>
                <td>{formatMoney(bike.hourlyRate)}</td>
                <td>{formatMoney(bike.dailyRate)}</td>
                <td><span className="status">{bike.status}</span></td>
                <td>
                  {bike.status === 'available'
                    ? <button onClick={() => setStatus(bike, 'maintenance')}>Send to maintenance</button>
                    : <button onClick={() => setStatus(bike, 'available')}>Mark available</button>}{' '}
                  <button onClick={() => retire(bike)}>Retire</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
