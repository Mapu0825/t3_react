const RENDER_URL = 'https://t3-react-12va.onrender.com'; // sin barra al final

const API_URL = import.meta.env.PROD
  ? RENDER_URL
  : import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function api(ruta, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${API_URL}${ruta}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'No se pudo conectar con el servidor');
  return data;
}