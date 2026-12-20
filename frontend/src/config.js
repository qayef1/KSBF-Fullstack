// Hanya alamat publik backend yang diekspos ke browser, bukan API key.
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/, '');
