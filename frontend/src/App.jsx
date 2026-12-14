import { useEffect, useState } from 'react';
import { api, getToken, setToken } from './api.js';
import LoginPage from './pages/LoginPage.jsx';
import BikesPage from './pages/BikesPage.jsx';
import ReservationsPage from './pages/ReservationsPage.jsx';
import AdminBikesPage from './pages/AdminBikesPage.jsx';

// Simple state-based navigation; a router library is not needed for four screens.
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('bikes');

  useEffect(() => {
    if (getToken()) api('/auth/me').then((d) => setUser(d.user)).catch(() => setToken(null));
  }, []);

  function handleLogin({ user, token }) {
    setToken(token);
    setUser(user);
    setPage('bikes');
  }

  // US-06: logout just forgets the token; JWTs expire on their own (see decision D-10).
  function logout() {
    setToken(null);
    setUser(null);
    setPage('bikes');
  }

  const nav = (name, label) => (
    <button onClick={() => setPage(name)} aria-current={page === name ? 'page' : undefined}>
      {label}
    </button>
  );

  return (
    <>
      <header>
        <h1>RideEasy</h1>
        {nav('bikes', 'Bikes')}
        {user && nav('reservations', 'My reservations')}
        {user?.role === 'admin' && nav('admin', 'Manage bikes')}
        {user ? <button onClick={logout}>Log out ({user.name})</button> : nav('login', 'Log in / Register')}
      </header>
      <main>
        {page === 'login' && <LoginPage onLogin={handleLogin} />}
        {page === 'bikes' && <BikesPage user={user} onNeedLogin={() => setPage('login')} />}
        {page === 'reservations' && user && <ReservationsPage />}
        {page === 'admin' && user?.role === 'admin' && <AdminBikesPage />}
      </main>
    </>
  );
}
