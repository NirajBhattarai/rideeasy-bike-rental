import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { formatMoney, localInputToIso } from '../format.js';

// US-12, US-14, US-15, US-17: browse, filter, search by time window and reserve.
export default function BikesPage({ user, onNeedLogin }) {
  const [bikes, setBikes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [window, setWindow] = useState({ start: '', end: '' });
  const [searched, setSearched] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    api('/categories').then((d) => setCategories(d.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    if (searched) return;
    const query = category ? `?category=${category}` : '';
    api(`/bikes${query}`).then((d) => setBikes(d.bikes)).catch((err) => setMessage({ type: 'error', text: err.message }));
  }, [category, searched]);

  async function search(e) {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    const params = new URLSearchParams({ start: localInputToIso(window.start), end: localInputToIso(window.end) });
    if (category) params.set('category', category);
    try {
      setBikes((await api(`/bikes/available?${params}`)).bikes);
      setSearched(true);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  async function reserve(bike) {
    if (!user) return onNeedLogin();
    try {
      const { reservation } = await api('/reservations', {
        method: 'POST',
        body: { bikeId: bike.id, startTime: localInputToIso(window.start), endTime: localInputToIso(window.end) },
      });
      setMessage({ type: 'success', text: `Reserved ${reservation.bikeName} for ${formatMoney(reservation.totalPrice)}.` });
      setBikes(bikes.filter((b) => b.id !== bike.id));
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  }

  return (
    <>
      <section>
        <h2>Find a bike</h2>
        <form onSubmit={search}>
          <label>Category
            <select value={category} onChange={(e) => { setCategory(e.target.value); setSearched(false); }}>
              <option value="">All</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label>Pick-up<input type="datetime-local" value={window.start} onChange={(e) => setWindow({ ...window, start: e.target.value })} required /></label>
          <label>Return<input type="datetime-local" value={window.end} onChange={(e) => setWindow({ ...window, end: e.target.value })} required /></label>
          <button type="submit">Check availability</button>
          {searched && <button type="button" onClick={() => setSearched(false)}>Show all bikes</button>}
        </form>
        {message.text && <p className={message.type} role="status">{message.text}</p>}
      </section>
      <section>
        <h2>{searched ? 'Available for your dates' : 'All bikes'}</h2>
        {bikes.length === 0 ? <p>No bikes match.</p> : (
          <table>
            <thead>
              <tr><th>Bike</th><th>Category</th><th>Per hour</th><th>Per day</th><th>{searched ? 'Your price' : 'Status'}</th><th></th></tr>
            </thead>
            <tbody>
              {bikes.map((bike) => (
                <tr key={bike.id}>
                  <td><strong>{bike.name}</strong><br /><small>{bike.description}</small></td>
                  <td>{bike.category.name}</td>
                  <td>{formatMoney(bike.hourlyRate)}</td>
                  <td>{formatMoney(bike.dailyRate)}</td>
                  <td>{searched ? formatMoney(bike.estimatedPrice) : <span className="status">{bike.status}</span>}</td>
                  <td>{searched && <button onClick={() => reserve(bike)}>Reserve</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!searched && <p><small>Choose pick-up and return times above to see prices and reserve.</small></p>}
      </section>
    </>
  );
}
