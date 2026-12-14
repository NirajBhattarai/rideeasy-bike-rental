import { useState } from 'react';
import { api } from '../api.js';

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    try {
      const body = mode === 'login' ? { email: form.email, password: form.password } : form;
      onLogin(await api(`/auth/${mode}`, { method: 'POST', body }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h2>{mode === 'login' ? 'Log in' : 'Create an account'}</h2>
      <form onSubmit={submit}>
        {mode === 'register' && (
          <label>Name<input value={form.name} onChange={update('name')} required /></label>
        )}
        <label>Email<input type="email" value={form.email} onChange={update('email')} required /></label>
        <label>Password<input type="password" value={form.password} onChange={update('password')} required /></label>
        <button type="submit">{mode === 'login' ? 'Log in' : 'Register'}</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
      <p>
        {mode === 'login' ? 'New to RideEasy? ' : 'Already have an account? '}
        <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Register' : 'Log in'}
        </button>
      </p>
      <p><small>Demo accounts: customer@rideeasy.local / Customer@123, admin@rideeasy.local / Admin@12345</small></p>
    </section>
  );
}
