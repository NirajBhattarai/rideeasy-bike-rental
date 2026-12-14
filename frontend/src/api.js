// Thin wrapper around fetch: adds the JWT and turns API errors into thrown Errors.
const TOKEN_KEY = 'rideeasy.token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => (token ? localStorage.setItem(TOKEN_KEY, token) : localStorage.removeItem(TOKEN_KEY));

export async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const details = data.details ? `: ${data.details.join('; ')}` : '';
    throw new Error(`${data.error || `Request failed (${res.status})`}${details}`);
  }
  return data;
}
