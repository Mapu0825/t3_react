import { useState } from 'react';
import { TextField, Button, Link, Stack, Alert } from '@mui/material';
import AuthCard from './AuthCard';
import { api } from '../../../shared/api';

export default function SignUp({ setPage, onLogin }) {
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const noCoinciden = form.confirm !== '' && form.password !== form.confirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (noCoinciden) return;
    setError('');
    setLoading(true);
    try {
      const { nombre, email, password } = form;
      const data = await api('/api/auth/register', {
        method: 'POST',
        body: { nombre, email, password },
      });
      onLogin(data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Crear cuenta">
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField label="Nombre completo" name="nombre" value={form.nombre} onChange={handleChange} required fullWidth />
          <TextField label="Correo" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} required fullWidth />
          <TextField
            label="Confirmar contraseña"
            name="confirm"
            type="password"
            value={form.confirm}
            onChange={handleChange}
            error={noCoinciden}
            helperText={noCoinciden ? 'Las contraseñas no coinciden' : ''}
            required
            fullWidth
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Button type="submit" variant="contained" size="large" disabled={loading}>
            {loading ? 'Creando cuenta...' : 'Registrarme'}
          </Button>
          <Link component="button" type="button" onClick={() => setPage('login')}>
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}