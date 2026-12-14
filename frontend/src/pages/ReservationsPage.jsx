import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { formatDateTime, formatMoney } from '../format.js';

// US-19 and part of US-26: list my reservations and cancel upcoming ones.
export default function ReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState('');

  const load = () => api('/reservations/me').then((d) => setReservations(d.reservations)).catch((err) => setError(err.message));
  useEffect(() => { load(); }, []);

  async function cancel(id) {
    setError('');
    try {
      await api(`/reservations/${id}/cancel`, { method: 'PATCH' });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h2>My reservations</h2>
      {error && <p className="error" role="alert">{error}</p>}
      {reservations.length === 0 ? <p>You have no reservations yet.</p> : (
        <table>
          <thead><tr><th>Bike</th><th>From</th><th>To</th><th>Price</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {reservations.map((r) => (
              <tr key={r.id}>
                <td>{r.bikeName}</td>
                <td>{formatDateTime(r.startTime)}</td>
                <td>{formatDateTime(r.endTime)}</td>
                <td>{formatMoney(r.totalPrice)}</td>
                <td><span className="status">{r.status}</span></td>
                <td>{r.status === 'reserved' && <button onClick={() => cancel(r.id)}>Cancel</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
