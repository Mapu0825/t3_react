import { useState } from 'react';
import { TextField, Button, Link, Stack, ToggleButton, ToggleButtonGroup, Typography, Alert } from '@mui/material';
import AuthCard from './AuthCard';
import { api } from '../../../shared/api';

export default function Login({ setPage, onLogin }) {
  const [role, setRole] = useState('cliente');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRole = (e, newRole) => {
    if (newRole) setRole(newRole);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api('/api/auth/login', {
        method: 'POST',
        body: { ...form, rol: role },
      });
      onLogin(data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Iniciar sesión">
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary" align="center">
            Entrar como
          </Typography>
          <ToggleButtonGroup value={role} exclusive onChange={handleRole} color="primary" fullWidth>
            <ToggleButton value="cliente">Cliente</ToggleButton>
            <ToggleButton value="admin">Administrador</ToggleButton>
          </ToggleButtonGroup>

          <TextField label="Correo" name="email" type="email" value={form.email} onChange={handleChange} required fullWidth />
          <TextField label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} required fullWidth />

          {error && <Alert severity="error">{error}</Alert>}

          <Button type="submit" variant="contained" size="large" disabled={loading}>
            {loading ? 'Entrando...' : `Entrar como ${role === 'admin' ? 'administrador' : 'cliente'}`}
          </Button>
          <Link component="button" type="button" onClick={() => setPage('recover')}>
            ¿Olvidaste tu contraseña?
          </Link>
          <Link component="button" type="button" onClick={() => setPage('register')}>
            ¿No tienes cuenta? Regístrate
          </Link>
        </Stack>
      </form>
    </AuthCard>
  );
}